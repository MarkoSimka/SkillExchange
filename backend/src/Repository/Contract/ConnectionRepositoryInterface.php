<?php

namespace App\Repository\Contract;

use App\Entity\Connection;

interface ConnectionRepositoryInterface
{
    public function findConnection(int $followerId, int $followingId): ?Connection;

    /**
     * @return Connection[]
     */
    public function findFollowers(int $userId): array;

    /**
     * @return Connection[]
     */
    public function findFollowing(int $userId): array;

    public function countFollowers(int $userId): int;

    public function countFollowing(int $userId): int;

    public function save(Connection $connection): void;

    public function delete(Connection $connection): void;
}
