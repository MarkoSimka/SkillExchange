<?php

namespace App\Controller\Api;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\Session;
use App\Entity\User;
use App\Entity\UserSkill;
use App\Service\Dashboard\DashboardService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

#[Route('/api/v1/dashboard')]
final class DashboardController extends AbstractController
{
    public function __construct(
        private readonly DashboardService $dashboardService
    ) {}

    #[Route('', name: 'get_dashboard', methods: ['GET'])]
    public function getDashboard(): JsonResponse
    {
        try {
            $data = $this->dashboardService->getDashboardData();

            return $this->json(
                $this->buildResponse(false, 'Dashboard data fetched successfully.', [
                    'user' => $data['user'],
                    'stats' => $data['stats'],
                    'upcomingSessions' => array_map(fn(Session $s) => $this->serializeSession($s), $data['upcomingSessions']),
                    'pendingSessions' => array_map(fn(Session $s) => $this->serializeSession($s), $data['pendingSessions']),
                    'completedSessions' => array_map(fn(Session $s) => $this->serializeSession($s), $data['completedSessions']),
                    'recommendedMentors' => array_map(fn(User $m) => $this->serializeMentor($m), $data['recommendedMentors']),
                ]),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable $e) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeSession(Session $session): array
    {
        return [
            'id' => $session->getId(),
            'title' => $session->getTitle(),
            'notes' => $session->getNotes(),
            'scheduledAt' => $session->getScheduledAt()?->format(\DateTimeInterface::ATOM),
            'duration' => $session->getDuration(),
            'meetingUrl' => $session->getMeetingUrl(),
            'status' => $session->getStatus()->value,
            'learner' => [
                'id' => $session->getLearner()?->getId(),
                'username' => $session->getLearner()?->getUsername(),
                'avatarUrl' => $session->getLearner()?->getAvatarUrl(),
            ],
            'mentor' => [
                'id' => $session->getMentor()?->getId(),
                'username' => $session->getMentor()?->getUsername(),
                'avatarUrl' => $session->getMentor()?->getAvatarUrl(),
                'title' => $session->getMentor()?->getTitle(),
            ],
            'skill' => [
                'id' => $session->getSkill()?->getId(),
                'name' => $session->getSkill()?->getName(),
            ],
        ];
    }

    private function serializeMentor(User $mentor): array
    {
        $teachSkills = array_values(array_filter(
            $mentor->getUserSkills()->toArray(),
            fn(UserSkill $userSkill): bool => $userSkill->getIntent() === UserSkillIntent::Teach
        ));

        return [
            'id' => $mentor->getId(),
            'username' => $mentor->getUsername(),
            'slug' => $mentor->getSlug(),
            'title' => $mentor->getTitle(),
            'bio' => $mentor->getBio(),
            'avatarUrl' => $mentor->getAvatarUrl(),
            'isVerified' => $mentor->getIsVerified(),
            'teachSkills' => array_map(fn(UserSkill $userSkill): array => [
                'skillId' => $userSkill->getSkill()?->getId(),
                'skillName' => $userSkill->getSkill()?->getName(),
                'level' => $userSkill->getLevel()?->value,
            ], $teachSkills),
        ];
    }

    private function buildResponse(bool $error, string $message, mixed $result): array
    {
        return [
            'error' => $error,
            'data' => [
                'message' => $message,
                'result' => $result,
            ],
        ];
    }
}
