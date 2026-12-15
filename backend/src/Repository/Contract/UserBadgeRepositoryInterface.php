<?php

namespace App\Repository\Contract;

use App\Entity\UserBadge;

interface UserBadgeRepositoryInterface
{
    public function findById(int $id): ?UserBadge;

    /**
     * @return UserBadge[]
     */
    public function findByUser(int $userId): array;

    public function findByUserAndBadge(int $userId, int $badgeId): ?UserBadge;

    public function save(UserBadge $userBadge): void;
}
