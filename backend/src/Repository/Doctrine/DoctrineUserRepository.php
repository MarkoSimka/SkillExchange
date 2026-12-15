<?php

namespace App\Repository\Doctrine;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\User;
use App\Repository\Contract\UserRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\ORM\QueryBuilder;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineUserRepository extends ServiceEntityRepository implements UserRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, User::class);
    }

    public function findByEmail(string $email): ?User
    {
        return $this->findOneBy(['email' => $email]);
    }

    public function findById(int $id): ?User
    {
        return $this->find($id);
    }

    public function findBySlug(string $slug): ?User
    {
        return $this->findOneBy(['slug' => $slug]);
    }

    public function findByUsername(string $username): ?User
    {
        return $this->findOneBy(['username' => $username]);
    }

    /**
     * @return User[]
     */
    public function findAllUsers(): array
    {
        return $this->findAll();
    }

    /**
     * @param array{q?: ?string, skillIds?: int[], level?: ?string, availability?: ?bool, sort?: string, page: int, limit: int} $criteria
     *
     * @return User[]
     */
    public function searchMentors(array $criteria): array
    {
        $qb = $this->buildMentorQuery($criteria)->select('DISTINCT u');
        $this->applyMentorSort($qb, $criteria['sort'] ?? 'newest');

        $limit = $criteria['limit'] ?? 20;
        $page = $criteria['page'] ?? 1;

        return $qb
            ->setFirstResult(($page - 1) * $limit)
            ->setMaxResults($limit)
            ->getQuery()
            ->getResult();
    }

    /**
     * @param array{q?: ?string, skillIds?: int[], level?: ?string, availability?: ?bool} $criteria
     */
    public function countMentors(array $criteria): int
    {
        return (int) $this->buildMentorQuery($criteria)
            ->select('COUNT(DISTINCT u.id)')
            ->getQuery()
            ->getSingleScalarResult();
    }

    /**
     * @param array{q?: ?string, skillIds?: int[], level?: ?string, availability?: ?bool} $criteria
     */
    private function buildMentorQuery(array $criteria): QueryBuilder
    {
        $qb = $this->createQueryBuilder('u')
            ->innerJoin('u.userSkills', 'us')
            ->andWhere('us.intent = :teachIntent')
            ->setParameter('teachIntent', UserSkillIntent::Teach->value);

        if (!empty($criteria['skillIds'])) {
            $qb->andWhere('us.skill IN (:skillIds)')
                ->setParameter('skillIds', $criteria['skillIds']);
        }

        if (!empty($criteria['level'])) {
            $qb->andWhere('us.level = :level')
                ->setParameter('level', $criteria['level']);
        }

        if (!empty($criteria['q'])) {
            $qb->andWhere('(u.username LIKE :q OR u.title LIKE :q OR u.bio LIKE :q)')
                ->setParameter('q', '%' . $criteria['q'] . '%');
        }

        if (array_key_exists('availability', $criteria) && $criteria['availability'] !== null) {
            $existsSlot = 'EXISTS ('
                . 'SELECT 1 FROM App\Entity\AvailabilitySlot slot '
                . 'WHERE slot.user = u AND slot.enabled = true'
                . ')';

            $qb->andWhere($criteria['availability'] ? $existsSlot : 'NOT ' . $existsSlot);
        }

        return $qb;
    }

    private function applyMentorSort(QueryBuilder $qb, string $sort): void
    {
        match ($sort) {
            // 'rating' and 'sessions' are placeholders until dedicated rating/session aggregates exist.
            'rating', 'sessions' => $qb->orderBy('u.id', 'DESC'),
            default => $qb->orderBy('u.createdAt', 'DESC'),
        };
    }

    public function save(User $user): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($user);
        $entityManager->flush();
    }

    public function delete(User $user): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($user);
        $entityManager->flush();
    }
}
