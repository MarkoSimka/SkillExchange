<?php

namespace App\Repository\Contract;

use App\Entity\Badge;

interface BadgeRepositoryInterface
{
    public function findById(int $id): ?Badge;

    public function findByName(string $name): ?Badge;

    /**
     * @return Badge[]
     */
    public function findAllBadges(): array;

    public function save(Badge $badge): void;

    public function delete(Badge $badge): void;
}
