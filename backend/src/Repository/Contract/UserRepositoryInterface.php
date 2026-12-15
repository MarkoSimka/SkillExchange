<?php

namespace App\Repository\Contract;

use App\Entity\User;

interface UserRepositoryInterface
{
    public function findByEmail(string $email): ?User;

    public function findById(int $id): ?User;

    public function findBySlug(string $slug): ?User;

    public function findByUsername(string $username): ?User;

    /**
     * @return User[]
     */
    public function findAllUsers(): array;

    /**
     * @param array{q?: ?string, skillIds?: int[], level?: ?string, availability?: ?bool, sort?: string, page: int, limit: int} $criteria
     *
     * @return User[]
     */
    public function searchMentors(array $criteria): array;

    /**
     * @param array{q?: ?string, skillIds?: int[], level?: ?string, availability?: ?bool} $criteria
     */
    public function countMentors(array $criteria): int;

    public function save(User $user): void;

    public function delete(User $user): void;
}