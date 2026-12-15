<?php

namespace App\Repository\Doctrine;

use App\Entity\Badge;
use App\Repository\Contract\BadgeRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineBadgeRepository extends ServiceEntityRepository implements BadgeRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Badge::class);
    }

    public function findById(int $id): ?Badge
    {
        return $this->find($id);
    }

    public function findByName(string $name): ?Badge
    {
        return $this->findOneBy(['name' => $name]);
    }

    /**
     * @return Badge[]
     */
    public function findAllBadges(): array
    {
        return $this->findAll();
    }

    public function save(Badge $badge): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($badge);
        $entityManager->flush();
    }

    public function delete(Badge $badge): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($badge);
        $entityManager->flush();
    }
}
