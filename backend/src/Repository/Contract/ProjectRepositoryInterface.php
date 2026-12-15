<?php

namespace App\Repository\Contract;

use App\Entity\Project;

interface ProjectRepositoryInterface
{
    public function findById(int $id): ?Project;

    /**
     * @return Project[]
     */
    public function findByUser(int $userId): array;

    public function save(Project $project): void;

    public function delete(Project $project): void;
}
