<?php

namespace App\Repository\Doctrine;

use App\Entity\Achievement;
use App\Repository\Contract\AchievementRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineAchievementRepository extends ServiceEntityRepository implements AchievementRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Achievement::class);
    }

    public function findById(int $id): ?Achievement
    {
        return $this->find($id);
    }

    /**
     * @return Achievement[]
     */
    public function findByUser(int $userId): array
    {
        return $this->findBy(['user' => $userId], ['achievedAt' => 'DESC']);
    }

    public function save(Achievement $achievement): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($achievement);
        $entityManager->flush();
    }

    public function delete(Achievement $achievement): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($achievement);
        $entityManager->flush();
    }
}
