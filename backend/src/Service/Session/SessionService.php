<?php

namespace App\Service\Session;

use App\Entity\Enum\SessionStatus;
use App\Entity\Enum\UserSkillIntent;
use App\Entity\Session;
use App\Repository\Contract\SessionRepositoryInterface;
use App\Repository\Contract\SkillRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;
use App\Repository\Contract\UserSkillRepositoryInterface;
use App\Entity\User;
use App\Service\Meeting\MeetingServiceInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class SessionService
{
    /**
     * @var array<string, array{from: SessionStatus[], to: SessionStatus, actor: string}>
     */
    private const TRANSITIONS = [
        'accept' => ['from' => [SessionStatus::Pending, SessionStatus::Rescheduled], 'to' => SessionStatus::Accepted, 'actor' => 'mentor'],
        'decline' => ['from' => [SessionStatus::Pending, SessionStatus::Rescheduled], 'to' => SessionStatus::Declined, 'actor' => 'mentor'],
        'cancel' => ['from' => [SessionStatus::Pending, SessionStatus::Accepted, SessionStatus::Rescheduled], 'to' => SessionStatus::Cancelled, 'actor' => 'either'],
        'complete' => ['from' => [SessionStatus::Accepted], 'to' => SessionStatus::Completed, 'actor' => 'mentor'],
    ];

    public function __construct(
        private readonly SessionRepositoryInterface $sessionRepository,
        private readonly UserRepositoryInterface $userRepository,
        private readonly SkillRepositoryInterface $skillRepository,
        private readonly UserSkillRepositoryInterface $userSkillRepository,
        private readonly MeetingServiceInterface $meetingService,
        private readonly Security $security
    ) {}

    /**
     * @param array<string, mixed> $filters
     *
     * @return Session[]
     */
    public function getAllSessions(array $filters): array
    {
        $criteria = [];

        if (isset($filters['learnerId']) && is_numeric($filters['learnerId'])) {
            $criteria['learnerId'] = (int) $filters['learnerId'];
        }

        if (isset($filters['mentorId']) && is_numeric($filters['mentorId'])) {
            $criteria['mentorId'] = (int) $filters['mentorId'];
        }

        if (!empty($filters['status'])) {
            $status = SessionStatus::tryFrom((string) $filters['status']);
            if ($status === null) {
                throw new \InvalidArgumentException('status must be one of: ' . $this->allowedStatusValues() . '.');
            }

            $criteria['status'] = $status->value;
        }

        return $criteria === []
            ? $this->sessionRepository->findAllSessions()
            : $this->sessionRepository->findByCriteria($criteria);
    }

    public function getSessionById(int $id): ?Session
    {
        return $this->sessionRepository->findById($id);
    }

    public function createSession(array $data): Session
    {
        $currentUser = $this->security->getUser();
        $authenticatedUserId = $currentUser instanceof User ? $currentUser->getId() : null;
        $learnerId = isset($data['learnerId']) && is_numeric($data['learnerId'])
            ? (int) $data['learnerId']
            : $authenticatedUserId;

        if ($learnerId === null) {
            throw new \InvalidArgumentException('learnerId is required.');
        }
        $mentorId = $this->requireIntField($data, 'mentorId');
        $skillId = $this->requireIntField($data, 'skillId');

        if ($learnerId === $mentorId) {
            throw new \InvalidArgumentException('learner and mentor must be different users.');
        }

        $learner = $this->userRepository->findById($learnerId);
        if ($learner === null) {
            throw new \InvalidArgumentException('Learner not found.');
        }

        $mentor = $this->userRepository->findById($mentorId);
        if ($mentor === null) {
            throw new \InvalidArgumentException('Mentor not found.');
        }

        $skill = $this->skillRepository->findById($skillId);
        if ($skill === null) {
            throw new \InvalidArgumentException('Skill not found.');
        }

        if ($this->userSkillRepository->findByUserSkillAndIntent($mentorId, $skillId, UserSkillIntent::Teach->value) === null) {
            throw new \InvalidArgumentException('Mentor does not teach the selected skill.');
        }

        $title = trim((string) ($data['title'] ?? ''));
        if ($title === '') {
            throw new \InvalidArgumentException('title is required.');
        }

        $scheduledAt = $this->parseDateTime($data['scheduledAt'] ?? null, 'scheduledAt');
        $duration = $this->requirePositiveIntField($data, 'duration');

        $session = new Session();
        $session->setLearner($learner);
        $session->setMentor($mentor);
        $session->setSkill($skill);
        $session->setTitle($title);
        $session->setNotes(!empty($data['notes']) ? (string) $data['notes'] : null);
        $session->setScheduledAt($scheduledAt);
        $session->setDuration($duration);
        $session->setMeetingUrl(!empty($data['meetingUrl']) ? (string) $data['meetingUrl'] : null);
        $session->setStatus(SessionStatus::Pending);

        $now = new \DateTime();
        $session->setCreatedAt($now);
        $session->setUpdatedAt($now);

        $this->sessionRepository->save($session);

        return $session;
    }

    public function acceptSession(int $id, array $data): ?Session
    {
        return $this->applyTransition($id, 'accept', $data);
    }

    public function declineSession(int $id, array $data): ?Session
    {
        return $this->applyTransition($id, 'decline', $data);
    }

    public function cancelSession(int $id, array $data): ?Session
    {
        return $this->applyTransition($id, 'cancel', $data);
    }

    public function completeSession(int $id, array $data): ?Session
    {
        return $this->applyTransition($id, 'complete', $data);
    }

    /**
     * @param array<string, mixed> $data
     * @return array{session: Session, joinUrl: string}
     */
    public function joinSession(int $id, array $data = []): array
    {
        $session = $this->sessionRepository->findById($id);
        if ($session === null) {
            throw new \InvalidArgumentException('Session not found.');
        }

        $actorId = isset($data['actorId']) && is_numeric($data['actorId'])
            ? (int) $data['actorId']
            : ($this->security->getUser() instanceof User ? $this->security->getUser()->getId() : null);

        if ($actorId === null) {
            throw new AccessDeniedException('Unauthorized.');
        }

        $isMentor = $session->getMentor()?->getId() === $actorId;
        $isLearner = $session->getLearner()?->getId() === $actorId;

        if (!$isMentor && !$isLearner) {
            throw new AccessDeniedException('You are not a participant in this session.');
        }

        if (!in_array($session->getStatus(), [SessionStatus::Accepted, SessionStatus::Completed], true)) {
            throw new \InvalidArgumentException(\sprintf('Cannot join session with status "%s". Session must be accepted.', $session->getStatus()->value));
        }

        if ($session->getMeetingUrl() === null) {
            $session->setMeetingUrl($this->meetingService->createMeeting($session));
            $session->setUpdatedAt(new \DateTime());
            $this->sessionRepository->save($session);
        }

        $currentUser = $isMentor ? $session->getMentor() : $session->getLearner();
        $joinUrl = $this->meetingService->joinMeeting($session, $currentUser);

        return [
            'session' => $session,
            'joinUrl' => $joinUrl,
        ];
    }

    public function rescheduleSession(int $id, array $data): ?Session
    {
        $session = $this->sessionRepository->findById($id);
        if ($session === null) {
            return null;
        }

        $this->assertActor($session, $data, 'either');
        $this->assertTransition($session->getStatus(), [SessionStatus::Pending, SessionStatus::Accepted, SessionStatus::Rescheduled], 'reschedule');

        $session->setScheduledAt($this->parseDateTime($data['scheduledAt'] ?? null, 'scheduledAt'));

        if (array_key_exists('duration', $data)) {
            $session->setDuration($this->requirePositiveIntField($data, 'duration'));
        }

        $session->setStatus(SessionStatus::Rescheduled);
        $session->setUpdatedAt(new \DateTime());

        $this->sessionRepository->save($session);

        return $session;
    }

    /**
     * @param array<string, mixed> $data
     */
    private function applyTransition(int $id, string $action, array $data): ?Session
    {
        $session = $this->sessionRepository->findById($id);
        if ($session === null) {
            return null;
        }

        $config = self::TRANSITIONS[$action];

        $this->assertActor($session, $data, $config['actor']);
        $this->assertTransition($session->getStatus(), $config['from'], $action);

        $session->setStatus($config['to']);
        if ($config['to'] === SessionStatus::Accepted && $session->getMeetingUrl() === null) {
            $session->setMeetingUrl($this->meetingService->createMeeting($session));
        }
        $session->setUpdatedAt(new \DateTime());

        $this->sessionRepository->save($session);

        return $session;
    }

    /**
     * @param array<string, mixed> $data
     */
    private function assertActor(Session $session, array $data, string $role): void
    {
        $actorId = isset($data['actorId']) && is_numeric($data['actorId'])
            ? (int) $data['actorId']
            : ($this->security->getUser() instanceof User ? $this->security->getUser()->getId() : null);

        if ($actorId === null) {
            throw new AccessDeniedException('actorId is required.');
        }

        $isMentor = $session->getMentor()?->getId() === $actorId;
        $isLearner = $session->getLearner()?->getId() === $actorId;

        $allowed = match ($role) {
            'mentor' => $isMentor,
            'learner' => $isLearner,
            'either' => $isMentor || $isLearner,
            default => false,
        };

        if (!$allowed) {
            throw new AccessDeniedException('You are not allowed to perform this action on this session.');
        }
    }

    /**
     * @param SessionStatus[] $allowedFrom
     */
    private function assertTransition(SessionStatus $current, array $allowedFrom, string $action): void
    {
        if (!\in_array($current, $allowedFrom, true)) {
            throw new \InvalidArgumentException(\sprintf('Cannot %s a session with status "%s".', $action, $current->value));
        }
    }

    private function parseDateTime(mixed $value, string $field): \DateTimeInterface
    {
        if (!\is_string($value) || $value === '') {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        try {
            return new \DateTime($value);
        } catch (\Exception) {
            throw new \InvalidArgumentException(\sprintf('%s must be a valid date/time.', $field));
        }
    }

    private function requireIntField(array $data, string $field): int
    {
        if (!isset($data[$field]) || !is_numeric($data[$field])) {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        return (int) $data[$field];
    }

    private function requirePositiveIntField(array $data, string $field): int
    {
        if (!isset($data[$field]) || !is_numeric($data[$field]) || (int) $data[$field] <= 0) {
            throw new \InvalidArgumentException(\sprintf('%s must be a positive integer.', $field));
        }

        return (int) $data[$field];
    }

    private function allowedStatusValues(): string
    {
        return implode(', ', array_map(static fn(SessionStatus $status): string => $status->value, SessionStatus::cases()));
    }
}
