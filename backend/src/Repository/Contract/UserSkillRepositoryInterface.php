<?php

namespace App\Repository\Contract;

use App\Entity\UserSkill;

interface UserSkillRepositoryInterface
{
    /**
     * @return UserSkill[]
     */
    public function findAllUserSkills(): array;

    public function findById(int $id): ?UserSkill;

    /**
     * @return UserSkill[]
     */
    public function findByUser(int $userId): array;

    /**
     * @return UserSkill[]
     */
    public function findBySkill(int $skillId): array;

    public function findByUserSkillAndIntent(int $userId, int $skillId, string $intent): ?UserSkill;

    public function save(UserSkill $userSkill): void;

    public function delete(UserSkill $userSkill): void;
}
