<?php

namespace App\Repository\Doctrine;

use App\Entity\UserBadge;
use App\Repository\Contract\UserBadgeRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineUserBadgeRepository extends ServiceEntityRepository implements UserBadgeRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, UserBadge::class);
    }

    public function findById(int $id): ?UserBadge
    {
        return $this->find($id);
    }

    /**
     * @return UserBadge[]
     */
    public function findByUser(int $userId): array
    {
        return $this->findBy(['user' => $userId], ['awardedAt' => 'DESC']);
    }

    public function findByUserAndBadge(int $userId, int $badgeId): ?UserBadge
    {
        return $this->findOneBy(['user' => $userId, 'badge' => $badgeId]);
    }

    public function save(UserBadge $userBadge): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($userBadge);
        $entityManager->flush();
    }
}
