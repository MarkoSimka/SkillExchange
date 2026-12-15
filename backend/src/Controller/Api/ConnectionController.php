<?php

namespace App\Controller\Api;

use App\Entity\Connection;
use App\Service\Connection\ConnectionService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class ConnectionController extends AbstractController
{
    public function __construct(
        private readonly ConnectionService $connectionService
    ) {}

    #[Route('/api/v1/users/{id}/follow', name: 'follow_user', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function follow(int $id): JsonResponse
    {
        try {
            $connection = $this->connectionService->followUser($id);

            return $this->json(
                $this->buildResponse(false, 'User followed successfully.', $this->serializeConnection($connection)),
                Response::HTTP_CREATED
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

    #[Route('/api/v1/users/{id}/follow', name: 'unfollow_user', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function unfollow(int $id): JsonResponse
    {
        try {
            $unfollowed = $this->connectionService->unfollowUser($id);

            if (!$unfollowed) {
                return $this->json(
                    $this->buildResponse(true, 'You are not following this user.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User unfollowed successfully.', null),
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

    #[Route('/api/v1/users/{id}/connections', name: 'get_user_connections', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getConnections(int $id): JsonResponse
    {
        try {
            $result = $this->connectionService->getUserConnections($id);

            return $this->json(
                $this->buildResponse(false, 'Connections fetched successfully.', [
                    'followers' => array_map(fn(Connection $c) => [
                        'id' => $c->getFollower()?->getId(),
                        'username' => $c->getFollower()?->getUsername(),
                        'avatarUrl' => $c->getFollower()?->getAvatarUrl(),
                        'title' => $c->getFollower()?->getTitle(),
                    ], $result['followers']),
                    'following' => array_map(fn(Connection $c) => [
                        'id' => $c->getFollowing()?->getId(),
                        'username' => $c->getFollowing()?->getUsername(),
                        'avatarUrl' => $c->getFollowing()?->getAvatarUrl(),
                        'title' => $c->getFollowing()?->getTitle(),
                    ], $result['following']),
                    'followerCount' => $result['followerCount'],
                    'followingCount' => $result['followingCount'],
                ]),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeConnection(Connection $connection): array
    {
        return [
            'id' => $connection->getId(),
            'follower' => [
                'id' => $connection->getFollower()?->getId(),
                'username' => $connection->getFollower()?->getUsername(),
            ],
            'following' => [
                'id' => $connection->getFollowing()?->getId(),
                'username' => $connection->getFollowing()?->getUsername(),
            ],
            'createdAt' => $connection->getCreatedAt()?->format(\DateTimeInterface::ATOM),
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
