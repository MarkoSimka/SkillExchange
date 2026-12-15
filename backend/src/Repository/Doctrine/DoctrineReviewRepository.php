<?php

namespace App\Repository\Doctrine;

use App\Entity\Review;
use App\Repository\Contract\ReviewRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineReviewRepository extends ServiceEntityRepository implements ReviewRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Review::class);
    }

    public function findById(int $id): ?Review
    {
        return $this->find($id);
    }

    public function findBySessionAndReviewer(int $sessionId, int $reviewerId): ?Review
    {
        return $this->findOneBy(['session' => $sessionId, 'reviewer' => $reviewerId]);
    }

    /**
     * @return Review[]
     */
    public function findByReviewee(int $revieweeId): array
    {
        return $this->findBy(['reviewee' => $revieweeId], ['createdAt' => 'DESC']);
    }

    public function getAverageRatingForReviewee(int $revieweeId): ?float
    {
        $result = $this->createQueryBuilder('r')
            ->select('AVG(r.rating)')
            ->andWhere('r.reviewee = :revieweeId')
            ->setParameter('revieweeId', $revieweeId)
            ->getQuery()
            ->getSingleScalarResult();

        return $result !== null ? (float) $result : null;
    }

    public function countForReviewee(int $revieweeId): int
    {
        return (int) $this->createQueryBuilder('r')
            ->select('COUNT(r.id)')
            ->andWhere('r.reviewee = :revieweeId')
            ->setParameter('revieweeId', $revieweeId)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function save(Review $review): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($review);
        $entityManager->flush();
    }
}
