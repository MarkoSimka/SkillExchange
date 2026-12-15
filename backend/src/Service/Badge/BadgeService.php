<?php

namespace App\Service\Badge;

use App\Entity\Badge;
use App\Entity\UserBadge;
use App\Repository\Contract\BadgeRepositoryInterface;
use App\Repository\Contract\UserBadgeRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;

/**
 * Awarding is exposed as a single primitive (awardBadge) so that future triggers
 * (e.g. session completed, review received, N sessions taught) can call it from
 * an event listener once their own threshold logic decides a user is eligible.
 */
class BadgeService
{
    public function __construct(
        private readonly BadgeRepositoryInterface $badgeRepository,
        private readonly UserBadgeRepositoryInterface $userBadgeRepository,
        private readonly UserRepositoryInterface $userRepository
    ) {}

    /**
     * @return Badge[]
     */
    public function getAllBadges(): array
    {
        return $this->badgeRepository->findAllBadges();
    }

    public function getBadgeById(int $id): ?Badge
    {
        return $this->badgeRepository->findById($id);
    }

    public function createBadge(array $data): Badge
    {
        $name = trim((string) ($data['name'] ?? ''));
        if ($name === '') {
            throw new \InvalidArgumentException('name is required.');
        }

        if ($this->badgeRepository->findByName($name) !== null) {
            throw new \InvalidArgumentException('A badge with this name already exists.');
        }

        $badge = new Badge();
        $badge->setName($name);
        $badge->setDescription(!empty($data['description']) ? (string) $data['description'] : null);
        $badge->setIcon(!empty($data['icon']) ? (string) $data['icon'] : null);
        $badge->setRequirement(!empty($data['requirement']) ? (string) $data['requirement'] : null);

        $this->badgeRepository->save($badge);

        return $badge;
    }

    public function updateBadge(int $id, array $data): ?Badge
    {
        $badge = $this->badgeRepository->findById($id);
        if ($badge === null) {
            return null;
        }

        if (array_key_exists('name', $data)) {
            $name = trim((string) $data['name']);
            if ($name === '') {
                throw new \InvalidArgumentException('name is required.');
            }

            $existing = $this->badgeRepository->findByName($name);
            if ($existing !== null && $existing->getId() !== $badge->getId()) {
                throw new \InvalidArgumentException('A badge with this name already exists.');
            }

            $badge->setName($name);
        }

        if (array_key_exists('description', $data)) {
            $badge->setDescription($data['description'] !== null ? (string) $data['description'] : null);
        }

        if (array_key_exists('icon', $data)) {
            $badge->setIcon($data['icon'] !== null ? (string) $data['icon'] : null);
        }

        if (array_key_exists('requirement', $data)) {
            $badge->setRequirement($data['requirement'] !== null ? (string) $data['requirement'] : null);
        }

        $this->badgeRepository->save($badge);

        return $badge;
    }

    public function deleteBadge(int $id): bool
    {
        $badge = $this->badgeRepository->findById($id);
        if ($badge === null) {
            return false;
        }

        $this->badgeRepository->delete($badge);

        return true;
    }

    /**
     * @return UserBadge[]
     */
    public function getUserBadges(int $userId): array
    {
        return $this->userBadgeRepository->findByUser($userId);
    }

    /**
     * Core awarding primitive. Any future trigger (completed session, review, teaching
     * milestone, etc.) should resolve the relevant badge id and call this method.
     */
    public function awardBadge(int $userId, int $badgeId): UserBadge
    {
        $user = $this->userRepository->findById($userId);
        if ($user === null) {
            throw new \InvalidArgumentException('User not found.');
        }

        $badge = $this->badgeRepository->findById($badgeId);
        if ($badge === null) {
            throw new \InvalidArgumentException('Badge not found.');
        }

        if ($this->userBadgeRepository->findByUserAndBadge($userId, $badgeId) !== null) {
            throw new \InvalidArgumentException('This user has already been awarded this badge.');
        }

        $userBadge = new UserBadge();
        $userBadge->setUser($user);
        $userBadge->setBadge($badge);
        $userBadge->setAwardedAt(new \DateTime());

        $this->userBadgeRepository->save($userBadge);

        return $userBadge;
    }
}
