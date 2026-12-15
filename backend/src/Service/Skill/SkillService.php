<?php

namespace App\Service\Skill;

use App\Entity\Skill;
use App\Repository\Contract\SkillRepositoryInterface;

class SkillService
{
    public function __construct(
        private readonly SkillRepositoryInterface $skillRepository
    ) {
    }

    /**
     * @return Skill[]
     */
    public function getAllSkills(): array
    {
        return $this->skillRepository->findAllSkills();
    }

    public function getSkillById(int $id): ?Skill
    {
        return $this->skillRepository->findById($id);
    }

    public function createSkill(array $data): Skill
    {
        $name = trim((string) ($data['name'] ?? ''));
        $category = trim((string) ($data['category'] ?? ''));

        if ($name === '' || $category === '') {
            throw new \InvalidArgumentException('name and category are required.');
        }

        if ($this->skillRepository->findByName($name) !== null) {
            throw new \InvalidArgumentException('Skill name already exists.');
        }

        $skill = new Skill();
        $skill->setName($name);
        $skill->setCategory($category);
        $skill->setDescription(isset($data['description']) && $data['description'] !== null ? (string) $data['description'] : null);

        $this->skillRepository->save($skill);

        return $skill;
    }

    public function updateSkill(int $id, array $data): ?Skill
    {
        $skill = $this->skillRepository->findById($id);
        if ($skill === null) {
            return null;
        }

        if (array_key_exists('name', $data)) {
            $name = trim((string) $data['name']);
            if ($name === '') {
                throw new \InvalidArgumentException('name is required.');
            }

            $existingSkill = $this->skillRepository->findByName($name);
            if ($existingSkill !== null && $existingSkill->getId() !== $skill->getId()) {
                throw new \InvalidArgumentException('Skill name already exists.');
            }

            $skill->setName($name);
        }

        if (array_key_exists('category', $data)) {
            $category = trim((string) $data['category']);
            if ($category === '') {
                throw new \InvalidArgumentException('category is required.');
            }

            $skill->setCategory($category);
        }

        if (array_key_exists('description', $data)) {
            $skill->setDescription($data['description'] !== null ? (string) $data['description'] : null);
        }

        $this->skillRepository->save($skill);

        return $skill;
    }

    public function deleteSkill(int $id): bool
    {
        $skill = $this->skillRepository->findById($id);
        if ($skill === null) {
            return false;
        }

        $this->skillRepository->delete($skill);

        return true;
    }
}