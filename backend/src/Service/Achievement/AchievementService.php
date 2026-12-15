<?php

namespace App\Service\Achievement;

use App\Entity\Achievement;
use App\Entity\User;
use App\Repository\Contract\AchievementRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class AchievementService
{
    public function __construct(
        private readonly AchievementRepositoryInterface $achievementRepository,
        private readonly Security $security
    ) {}

    /**
     * @return Achievement[]
     */
    public function getAchievementsByUser(int $userId): array
    {
        return $this->achievementRepository->findByUser($userId);
    }

    public function getAchievementById(int $id): ?Achievement
    {
        return $this->achievementRepository->findById($id);
    }

    public function createAchievement(array $data): Achievement
    {
        $user = $this->requireCurrentUser();

        $title = trim((string) ($data['title'] ?? ''));
        if ($title === '') {
            throw new \InvalidArgumentException('title is required.');
        }

        $achievement = new Achievement();
        $achievement->setUser($user);
        $achievement->setTitle($title);
        $achievement->setDescription(!empty($data['description']) ? (string) $data['description'] : null);
        $achievement->setIcon(!empty($data['icon']) ? (string) $data['icon'] : null);
        $achievement->setAchievedAt(
            isset($data['achievedAt']) ? $this->parseDateTime($data['achievedAt']) : new \DateTime()
        );

        $this->achievementRepository->save($achievement);

        return $achievement;
    }

    public function updateAchievement(int $id, array $data): ?Achievement
    {
        $achievement = $this->achievementRepository->findById($id);
        if ($achievement === null) {
            return null;
        }

        $this->assertOwner($achievement);

        if (array_key_exists('title', $data)) {
            $title = trim((string) $data['title']);
            if ($title === '') {
                throw new \InvalidArgumentException('title is required.');
            }

            $achievement->setTitle($title);
        }

        if (array_key_exists('description', $data)) {
            $achievement->setDescription($data['description'] !== null ? (string) $data['description'] : null);
        }

        if (array_key_exists('icon', $data)) {
            $achievement->setIcon($data['icon'] !== null ? (string) $data['icon'] : null);
        }

        if (array_key_exists('achievedAt', $data) && $data['achievedAt'] !== null) {
            $achievement->setAchievedAt($this->parseDateTime($data['achievedAt']));
        }

        $this->achievementRepository->save($achievement);

        return $achievement;
    }

    public function deleteAchievement(int $id): bool
    {
        $achievement = $this->achievementRepository->findById($id);
        if ($achievement === null) {
            return false;
        }

        $this->assertOwner($achievement);
        $this->achievementRepository->delete($achievement);

        return true;
    }

    private function assertOwner(Achievement $achievement): void
    {
        $user = $this->requireCurrentUser();
        if ($achievement->getUser()?->getId() !== $user->getId()) {
            throw new AccessDeniedException('You are not allowed to modify this achievement.');
        }
    }

    private function parseDateTime(mixed $value): \DateTimeInterface
    {
        if (!\is_string($value) || $value === '') {
            throw new \InvalidArgumentException('achievedAt must be a valid date/time.');
        }

        try {
            return new \DateTime($value);
        } catch (\Exception) {
            throw new \InvalidArgumentException('achievedAt must be a valid date/time.');
        }
    }

    private function requireCurrentUser(): User
    {
        $user = $this->security->getUser();
        if (!$user instanceof User) {
            throw new AccessDeniedException('Unauthorized.');
        }

        return $user;
    }
}
