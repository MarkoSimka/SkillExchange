<?php

namespace App\Controller\Api;

use App\Entity\Badge;
use App\Entity\UserBadge;
use App\Service\Badge\BadgeService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class BadgeController extends AbstractController
{
    public function __construct(
        private readonly BadgeService $badgeService
    ) {}

    #[Route('/api/v1/badges', name: 'get_badges', methods: ['GET'])]
    public function getBadges(): JsonResponse
    {
        try {
            $badges = $this->badgeService->getAllBadges();

            return $this->json(
                $this->buildResponse(false, 'Badges fetched successfully.', array_map(
                    fn(Badge $badge): array => $this->serializeBadge($badge),
                    $badges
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

    #[Route('/api/v1/badges/{id}', name: 'get_badge', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getBadge(int $id): JsonResponse
    {
        try {
            $badge = $this->badgeService->getBadgeById($id);

            if ($badge === null) {
                return $this->json(
                    $this->buildResponse(true, 'Badge not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Badge fetched successfully.', $this->serializeBadge($badge)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/badges', name: 'create_badge', methods: ['POST'])]
    public function createBadge(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $badge = $this->badgeService->createBadge($payload);

            return $this->json(
                $this->buildResponse(false, 'Badge created successfully.', $this->serializeBadge($badge)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (UniqueConstraintViolationException | \InvalidArgumentException $exception) {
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

    #[Route('/api/v1/badges/{id}', name: 'update_badge', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateBadge(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $badge = $this->badgeService->updateBadge($id, $payload);

            if ($badge === null) {
                return $this->json(
                    $this->buildResponse(true, 'Badge not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Badge updated successfully.', $this->serializeBadge($badge)),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (UniqueConstraintViolationException | \InvalidArgumentException $exception) {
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

    #[Route('/api/v1/badges/{id}', name: 'delete_badge', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteBadge(int $id): JsonResponse
    {
        try {
            $deleted = $this->badgeService->deleteBadge($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Badge not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Badge deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/badges/{id}/award', name: 'award_badge', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function awardBadge(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            if (!isset($payload['userId']) || !is_numeric($payload['userId'])) {
                return $this->json(
                    $this->buildResponse(true, 'userId is required.', null),
                    Response::HTTP_BAD_REQUEST
                );
            }

            $userBadge = $this->badgeService->awardBadge((int) $payload['userId'], $id);

            return $this->json(
                $this->buildResponse(false, 'Badge awarded successfully.', $this->serializeUserBadge($userBadge)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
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

    #[Route('/api/v1/users/{userId}/badges', name: 'get_user_badges', methods: ['GET'], requirements: ['userId' => '\d+'])]
    public function getUserBadges(int $userId): JsonResponse
    {
        try {
            $userBadges = $this->badgeService->getUserBadges($userId);

            return $this->json(
                $this->buildResponse(false, 'User badges fetched successfully.', array_map(
                    fn(UserBadge $userBadge): array => $this->serializeUserBadge($userBadge),
                    $userBadges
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

    private function serializeBadge(Badge $badge): array
    {
        return [
            'id' => $badge->getId(),
            'name' => $badge->getName(),
            'description' => $badge->getDescription(),
            'icon' => $badge->getIcon(),
            'requirement' => $badge->getRequirement(),
        ];
    }

    private function serializeUserBadge(UserBadge $userBadge): array
    {
        $badge = $userBadge->getBadge();

        return [
            'id' => $userBadge->getId(),
            'user' => [
                'id' => $userBadge->getUser()?->getId(),
                'username' => $userBadge->getUser()?->getUsername(),
            ],
            'badge' => $badge !== null ? $this->serializeBadge($badge) : null,
            'awardedAt' => $userBadge->getAwardedAt()?->format(\DateTimeInterface::ATOM),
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
