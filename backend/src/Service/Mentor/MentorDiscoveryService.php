<?php

namespace App\Service\Mentor;

use App\Entity\Enum\UserSkillLevel;
use App\Repository\Contract\SkillRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;

class MentorDiscoveryService
{
    private const DEFAULT_PAGE = 1;
    private const DEFAULT_LIMIT = 20;
    private const MAX_LIMIT = 100;
    private const ALLOWED_SORTS = ['rating', 'sessions', 'newest'];

    public function __construct(
        private readonly UserRepositoryInterface $userRepository,
        private readonly SkillRepositoryInterface $skillRepository
    ) {}

    /**
     * @param array<string, mixed> $filters
     *
     * @return array{mentors: \App\Entity\User[], page: int, limit: int, total: int, totalPages: int}
     */
    public function search(array $filters): array
    {
        $criteria = $this->buildCriteria($filters);

        if ($criteria === null) {
            return [
                'mentors' => [],
                'page' => self::DEFAULT_PAGE,
                'limit' => self::DEFAULT_LIMIT,
                'total' => 0,
                'totalPages' => 0,
            ];
        }

        $mentors = $this->userRepository->searchMentors($criteria);
        $total = $this->userRepository->countMentors($criteria);

        return [
            'mentors' => $mentors,
            'page' => $criteria['page'],
            'limit' => $criteria['limit'],
            'total' => $total,
            'totalPages' => (int) ceil($total / $criteria['limit']),
        ];
    }

    /**
     * @param array<string, mixed> $filters
     *
     * @return array{q: ?string, skillIds: int[], level: ?string, availability: ?bool, sort: string, page: int, limit: int}|null
     */
    private function buildCriteria(array $filters): ?array
    {
        $page = isset($filters['page']) && is_numeric($filters['page']) ? (int) $filters['page'] : self::DEFAULT_PAGE;
        $page = max(1, $page);

        $limit = isset($filters['limit']) && is_numeric($filters['limit']) ? (int) $filters['limit'] : self::DEFAULT_LIMIT;
        $limit = max(1, min(self::MAX_LIMIT, $limit));

        $sort = !empty($filters['sort']) ? (string) $filters['sort'] : 'newest';
        if (!\in_array($sort, self::ALLOWED_SORTS, true)) {
            throw new \InvalidArgumentException('sort must be one of: ' . implode(', ', self::ALLOWED_SORTS) . '.');
        }

        $level = null;
        if (!empty($filters['level'])) {
            $level = UserSkillLevel::tryFrom((string) $filters['level']);
            if ($level === null) {
                throw new \InvalidArgumentException('level must be one of: beginner, advanced, expert.');
            }
        }

        $availability = null;
        if (isset($filters['availability']) && $filters['availability'] !== '') {
            $availability = filter_var($filters['availability'], \FILTER_VALIDATE_BOOLEAN, \FILTER_NULL_ON_FAILURE);
            if ($availability === null) {
                throw new \InvalidArgumentException('availability must be a boolean value.');
            }
        }

        $skillIds = [];
        if (!empty($filters['skills'])) {
            $names = array_filter(array_map('trim', explode(',', (string) $filters['skills'])));
            foreach ($names as $name) {
                $skill = $this->skillRepository->findByName($name);
                if ($skill !== null) {
                    $skillIds[] = $skill->getId();
                }
            }

            if ($skillIds === []) {
                return null;
            }
        }

        return [
            'q' => !empty($filters['q']) ? trim((string) $filters['q']) : null,
            'skillIds' => $skillIds,
            'level' => $level?->value,
            'availability' => $availability,
            'sort' => $sort,
            'page' => $page,
            'limit' => $limit,
        ];
    }
}
