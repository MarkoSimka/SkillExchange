<?php

namespace App\Controller\Api;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\User;
use App\Entity\UserSkill;
use App\Repository\Contract\ReviewRepositoryInterface;
use App\Repository\Contract\SessionRepositoryInterface;
use App\Service\Connection\ConnectionService;
use App\Service\Mentor\MentorDiscoveryService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/mentors')]
final class MentorDiscoveryController extends AbstractController
{
    public function __construct(
        private readonly MentorDiscoveryService $mentorDiscoveryService,
        private readonly ReviewRepositoryInterface $reviewRepository,
        private readonly SessionRepositoryInterface $sessionRepository,
        private readonly ConnectionService $connectionService
    ) {}

    #[Route('', name: 'get_mentors', methods: ['GET'])]
    public function getMentors(Request $request): JsonResponse
    {
        try {
            $result = $this->mentorDiscoveryService->search($request->query->all());

            return $this->json(
                $this->buildResponse(false, 'Mentors fetched successfully.', [
                    'mentors' => array_map(
                        fn(User $mentor): array => $this->serializeMentor($mentor),
                        $result['mentors']
                    ),
                    'pagination' => [
                        'page' => $result['page'],
                        'limit' => $result['limit'],
                        'total' => $result['total'],
                        'totalPages' => $result['totalPages'],
                    ],
                ]),
                Response::HTTP_OK
            );
        } catch (\InvalidArgumentException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeMentor(User $mentor): array
    {
        $teachSkills = array_values(array_filter(
            $mentor->getUserSkills()->toArray(),
            fn(UserSkill $userSkill): bool => $userSkill->getIntent() === UserSkillIntent::Teach
        ));

        $mentorId = $mentor->getId();
        $avgRating = $mentorId !== null ? $this->reviewRepository->getAverageRatingForReviewee($mentorId) : null;
        $sessions = $mentorId !== null ? $this->sessionRepository->findByMentor($mentorId) : [];
        $currentUser = $this->getUser();

        return [
            'id' => $mentor->getId(),
            'username' => $mentor->getUsername(),
            'slug' => $mentor->getSlug(),
            'title' => $mentor->getTitle(),
            'bio' => $mentor->getBio(),
            'location' => $mentor->getLocation(),
            'avatarUrl' => $mentor->getAvatarUrl(),
            'isVerified' => $mentor->getIsVerified(),
            'rating' => $avgRating !== null ? round($avgRating, 1) : 5.0,
            'sessionCount' => count($sessions),
            'isFollowing' => $currentUser instanceof User && $mentorId !== null
                ? $this->connectionService->isFollowing((int) $currentUser->getId(), $mentorId)
                : false,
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
