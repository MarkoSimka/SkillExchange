<?php

namespace App\Service\Connection;

use App\Entity\Connection;
use App\Entity\User;
use App\Repository\Contract\ConnectionRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class ConnectionService
{
    public function __construct(
        private readonly ConnectionRepositoryInterface $connectionRepository,
        private readonly UserRepositoryInterface $userRepository,
        private readonly Security $security
    ) {}

    public function followUser(int $targetUserId): Connection
    {
        $currentUser = $this->requireCurrentUser();
        if ($currentUser->getId() === $targetUserId) {
            throw new \InvalidArgumentException('You cannot follow yourself.');
        }

        $targetUser = $this->userRepository->findById($targetUserId);
        if ($targetUser === null) {
            throw new \InvalidArgumentException('User not found.');
        }

        $existing = $this->connectionRepository->findConnection($currentUser->getId(), $targetUserId);
        if ($existing !== null) {
            return $existing;
        }

        $connection = new Connection();
        $connection->setFollower($currentUser);
        $connection->setFollowing($targetUser);
        $connection->setCreatedAt(new \DateTime());

        $this->connectionRepository->save($connection);

        return $connection;
    }

    public function unfollowUser(int $targetUserId): bool
    {
        $currentUser = $this->requireCurrentUser();

        $connection = $this->connectionRepository->findConnection($currentUser->getId(), $targetUserId);
        if ($connection === null) {
            return false;
        }

        $this->connectionRepository->delete($connection);

        return true;
    }

    /**
     * @return array{followers: Connection[], following: Connection[], followerCount: int, followingCount: int}
     */
    public function getUserConnections(int $userId): array
    {
        return [
            'followers' => $this->connectionRepository->findFollowers($userId),
            'following' => $this->connectionRepository->findFollowing($userId),
            'followerCount' => $this->connectionRepository->countFollowers($userId),
            'followingCount' => $this->connectionRepository->countFollowing($userId),
        ];
    }

    public function isFollowing(int $followerId, int $followingId): bool
    {
        return $this->connectionRepository->findConnection($followerId, $followingId) !== null;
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
