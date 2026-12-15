<?php

namespace App\Repository\Contract;

use App\Entity\Achievement;

interface AchievementRepositoryInterface
{
    public function findById(int $id): ?Achievement;

    /**
     * @return Achievement[]
     */
    public function findByUser(int $userId): array;

    public function save(Achievement $achievement): void;

    public function delete(Achievement $achievement): void;
}
