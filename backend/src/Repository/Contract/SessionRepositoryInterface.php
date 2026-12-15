<?php

namespace App\Repository\Contract;

use App\Entity\Session;

interface SessionRepositoryInterface
{
    public function findById(int $id): ?Session;

    /**
     * @return Session[]
     */
    public function findAllSessions(): array;

    /**
     * @param array{learnerId?: int, mentorId?: int, status?: string} $criteria
     *
     * @return Session[]
     */
    public function findByCriteria(array $criteria): array;

    public function save(Session $session): void;
}
