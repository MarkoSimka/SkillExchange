<?php

namespace App\Repository\Contract;

use App\Entity\Skill;

interface SkillRepositoryInterface
{
    /**
     * @return Skill[]
     */
    public function findAllSkills(): array;

    public function findById(int $id): ?Skill;

    public function findByName(string $name): ?Skill;

    public function save(Skill $skill): void;

    public function delete(Skill $skill): void;
}