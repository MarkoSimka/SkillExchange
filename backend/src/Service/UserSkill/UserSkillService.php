<?php

namespace App\Service\UserSkill;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\Enum\UserSkillLevel;
use App\Entity\UserSkill;
use App\Repository\Contract\SkillRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;
use App\Repository\Contract\UserSkillRepositoryInterface;

class UserSkillService
{
    public function __construct(
        private readonly UserSkillRepositoryInterface $userSkillRepository,
        private readonly UserRepositoryInterface $userRepository,
        private readonly SkillRepositoryInterface $skillRepository
    ) {}

    /**
     * @return UserSkill[]
     */
    public function getAllUserSkills(): array
    {
        return $this->userSkillRepository->findAllUserSkills();
    }

    public function getUserSkillById(int $id): ?UserSkill
    {
        return $this->userSkillRepository->findById($id);
    }

    /**
     * @return UserSkill[]
     */
    public function getUserSkillsByUser(int $userId): array
    {
        return $this->userSkillRepository->findByUser($userId);
    }

    /**
     * @return UserSkill[]
     */
    public function getUserSkillsBySkill(int $skillId): array
    {
        return $this->userSkillRepository->findBySkill($skillId);
    }

    public function createUserSkill(array $data): UserSkill
    {
        $userId = $this->requireIntField($data, 'userId');
        $skillId = $this->requireIntField($data, 'skillId');
        $intent = $this->resolveIntent($data);
        $level = $this->resolveLevel($data);

        $user = $this->userRepository->findById($userId);
        if ($user === null) {
            throw new \InvalidArgumentException('User not found.');
        }

        $skill = $this->skillRepository->findById($skillId);
        if ($skill === null) {
            throw new \InvalidArgumentException('Skill not found.');
        }

        if ($this->userSkillRepository->findByUserSkillAndIntent($userId, $skillId, $intent->value) !== null) {
            throw new \InvalidArgumentException('This user already has a record for this skill and intent.');
        }

        $userSkill = new UserSkill();
        $userSkill->setUser($user);
        $userSkill->setSkill($skill);
        $userSkill->setIntent($intent);
        $userSkill->setLevel($level);

        $this->userSkillRepository->save($userSkill);

        return $userSkill;
    }

    public function updateUserSkill(int $id, array $data): ?UserSkill
    {
        $userSkill = $this->userSkillRepository->findById($id);
        if ($userSkill === null) {
            return null;
        }

        $newUser = $userSkill->getUser();
        if (array_key_exists('userId', $data)) {
            $newUser = $this->userRepository->findById($this->requireIntField($data, 'userId'));
            if ($newUser === null) {
                throw new \InvalidArgumentException('User not found.');
            }
        }

        $newSkill = $userSkill->getSkill();
        if (array_key_exists('skillId', $data)) {
            $newSkill = $this->skillRepository->findById($this->requireIntField($data, 'skillId'));
            if ($newSkill === null) {
                throw new \InvalidArgumentException('Skill not found.');
            }
        }

        $newIntent = array_key_exists('intent', $data) ? $this->resolveIntent($data) : $userSkill->getIntent();
        $newLevel = array_key_exists('level', $data) ? $this->resolveLevel($data) : $userSkill->getLevel();

        $existing = $this->userSkillRepository->findByUserSkillAndIntent($newUser->getId(), $newSkill->getId(), $newIntent->value);
        if ($existing !== null && $existing->getId() !== $userSkill->getId()) {
            throw new \InvalidArgumentException('This user already has a record for this skill and intent.');
        }

        $userSkill->setUser($newUser);
        $userSkill->setSkill($newSkill);
        $userSkill->setIntent($newIntent);
        $userSkill->setLevel($newLevel);

        $this->userSkillRepository->save($userSkill);

        return $userSkill;
    }

    public function deleteUserSkill(int $id): bool
    {
        $userSkill = $this->userSkillRepository->findById($id);
        if ($userSkill === null) {
            return false;
        }

        $this->userSkillRepository->delete($userSkill);

        return true;
    }

    private function requireIntField(array $data, string $field): int
    {
        if (!isset($data[$field]) || !is_numeric($data[$field])) {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        return (int) $data[$field];
    }

    private function resolveIntent(array $data): UserSkillIntent
    {
        if (!isset($data['intent']) || !is_string($data['intent'])) {
            throw new \InvalidArgumentException('intent is required.');
        }

        $intent = UserSkillIntent::tryFrom($data['intent']);
        if ($intent === null) {
            throw new \InvalidArgumentException('intent must be one of: teach, learn.');
        }

        return $intent;
    }

    private function resolveLevel(array $data): UserSkillLevel
    {
        if (!isset($data['level']) || !is_string($data['level'])) {
            throw new \InvalidArgumentException('level is required.');
        }

        $level = UserSkillLevel::tryFrom($data['level']);
        if ($level === null) {
            throw new \InvalidArgumentException('level must be one of: beginner, advanced, expert.');
        }

        return $level;
    }
}
