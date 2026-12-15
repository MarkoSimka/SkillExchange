<?php

namespace App\Service\Dashboard;

use App\Entity\Enum\SessionStatus;
use App\Entity\Enum\UserSkillIntent;
use App\Entity\Session;
use App\Entity\User;
use App\Entity\UserSkill;
use App\Repository\Contract\ReviewRepositoryInterface;
use App\Repository\Contract\SessionRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class DashboardService
{
    public function __construct(
        private readonly SessionRepositoryInterface $sessionRepository,
        private readonly UserRepositoryInterface $userRepository,
        private readonly ReviewRepositoryInterface $reviewRepository,
        private readonly Security $security
    ) {}

    /**
     * @return array<string, mixed>
     */
    public function getDashboardData(): array
    {
        $user = $this->requireCurrentUser();
        $userId = $user->getId();

        $allLearnerSessions = $this->sessionRepository->findByLearner($userId);
        $allMentorSessions = $this->sessionRepository->findByMentor($userId);

        $allUserSessions = [];
        $sessionMap = [];
        foreach (array_merge($allLearnerSessions, $allMentorSessions) as $session) {
            if ($session->getId() !== null && !isset($sessionMap[$session->getId()])) {
                $sessionMap[$session->getId()] = true;
                $allUserSessions[] = $session;
            }
        }

        $upcomingSessions = array_values(array_filter(
            $allUserSessions,
            fn(Session $s) => in_array($s->getStatus(), [SessionStatus::Accepted, SessionStatus::Rescheduled], true)
        ));
        usort($upcomingSessions, fn(Session $a, Session $b) => ($a->getScheduledAt()?->getTimestamp() ?? 0) <=> ($b->getScheduledAt()?->getTimestamp() ?? 0));

        $pendingSessions = array_values(array_filter(
            $allUserSessions,
            fn(Session $s) => $s->getStatus() === SessionStatus::Pending
        ));

        $completedSessions = array_values(array_filter(
            $allUserSessions,
            fn(Session $s) => $s->getStatus() === SessionStatus::Completed
        ));
        usort($completedSessions, fn(Session $a, Session $b) => ($b->getScheduledAt()?->getTimestamp() ?? 0) <=> ($a->getScheduledAt()?->getTimestamp() ?? 0));

        $now = new \DateTime();
        $startOfMonth = (clone $now)->modify('first day of this month 00:00:00');
        $monthlySessions = array_filter(
            $allUserSessions,
            fn(Session $s) => $s->getScheduledAt() !== null && $s->getScheduledAt() >= $startOfMonth
        );

        $reviewStats = $this->reviewRepository->findByReviewee($userId);
        $avgRating = $this->reviewRepository->getAverageRatingForReviewee($userId) ?? 5.0;

        $userLearningSkillIds = [];
        foreach ($user->getUserSkills() as $us) {
            if ($us->getIntent() === UserSkillIntent::Learn && $us->getSkill() !== null) {
                $userLearningSkillIds[] = $us->getSkill()->getId();
            }
        }

        $searchCriteria = [
            'skillIds' => $userLearningSkillIds,
            'limit' => 5,
            'page' => 1,
            'sort' => 'rating',
        ];
        $recommendedMentors = $this->userRepository->searchMentors($searchCriteria);
        if (empty($recommendedMentors)) {
            $recommendedMentors = $this->userRepository->searchMentors(['limit' => 5, 'page' => 1, 'sort' => 'rating']);
        }
        $recommendedMentors = array_values(array_filter(
            $recommendedMentors,
            fn(User $m) => $m->getId() !== $userId
        ));

        return [
            'user' => [
                'id' => $user->getId(),
                'username' => $user->getUsername(),
                'name' => $user->getUsername(),
                'title' => $user->getTitle() ?? 'SkillExchange Member',
                'avatarUrl' => $user->getAvatarUrl(),
                'slug' => $user->getSlug(),
            ],
            'stats' => [
                'monthlySessionCount' => count($monthlySessions),
                'totalCompletedSessions' => count($completedSessions),
                'upcomingCount' => count($upcomingSessions),
                'pendingCount' => count($pendingSessions),
                'averageRating' => round($avgRating, 1),
                'reviewCount' => count($reviewStats),
            ],
            'upcomingSessions' => $upcomingSessions,
            'pendingSessions' => $pendingSessions,
            'completedSessions' => array_slice($completedSessions, 0, 5),
            'recommendedMentors' => array_slice($recommendedMentors, 0, 4),
        ];
    }

    private function requireCurrentUser(): User
    {
        $user = $this->security->getUser();
        if (!$user instanceof User) {
            throw new AccessDeniedException('Unauthorized.');
        }

        return $user;
    }
}
