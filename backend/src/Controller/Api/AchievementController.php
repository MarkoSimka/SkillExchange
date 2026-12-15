<?php

namespace App\Controller\Api;

use App\Entity\Achievement;
use App\Service\Achievement\AchievementService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class AchievementController extends AbstractController
{
    public function __construct(
        private readonly AchievementService $achievementService
    ) {}

    #[Route('/api/v1/users/{userId}/achievements', name: 'get_user_achievements', methods: ['GET'], requirements: ['userId' => '\d+'])]
    public function getUserAchievements(int $userId): JsonResponse
    {
        try {
            $achievements = $this->achievementService->getAchievementsByUser($userId);

            return $this->json(
                $this->buildResponse(false, 'Achievements fetched successfully.', array_map(
                    fn(Achievement $achievement): array => $this->serializeAchievement($achievement),
                    $achievements
                )),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/achievements/{id}', name: 'get_achievement', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getAchievement(int $id): JsonResponse
    {
        try {
            $achievement = $this->achievementService->getAchievementById($id);

            if ($achievement === null) {
                return $this->json(
                    $this->buildResponse(true, 'Achievement not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Achievement fetched successfully.', $this->serializeAchievement($achievement)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/achievements', name: 'create_achievement', methods: ['POST'])]
    public function createAchievement(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $achievement = $this->achievementService->createAchievement($payload);

            return $this->json(
                $this->buildResponse(false, 'Achievement created successfully.', $this->serializeAchievement($achievement)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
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

    #[Route('/api/v1/achievements/{id}', name: 'update_achievement', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateAchievement(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $achievement = $this->achievementService->updateAchievement($id, $payload);

            if ($achievement === null) {
                return $this->json(
                    $this->buildResponse(true, 'Achievement not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Achievement updated successfully.', $this->serializeAchievement($achievement)),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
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

    #[Route('/api/v1/achievements/{id}', name: 'delete_achievement', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteAchievement(int $id): JsonResponse
    {
        try {
            $deleted = $this->achievementService->deleteAchievement($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Achievement not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Achievement deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeAchievement(Achievement $achievement): array
    {
        return [
            'id' => $achievement->getId(),
            'user' => [
                'id' => $achievement->getUser()?->getId(),
                'username' => $achievement->getUser()?->getUsername(),
            ],
            'title' => $achievement->getTitle(),
            'description' => $achievement->getDescription(),
            'icon' => $achievement->getIcon(),
            'achievedAt' => $achievement->getAchievedAt()?->format(\DateTimeInterface::ATOM),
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
