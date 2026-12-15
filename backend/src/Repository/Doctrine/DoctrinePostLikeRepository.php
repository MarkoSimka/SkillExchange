<?php

namespace App\Repository\Doctrine;

use App\Entity\PostLike;
use App\Repository\Contract\PostLikeRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrinePostLikeRepository extends ServiceEntityRepository implements PostLikeRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PostLike::class);
    }

    public function findByPostAndUser(int $postId, int $userId): ?PostLike
    {
        return $this->findOneBy(['post' => $postId, 'user' => $userId]);
    }

    public function countByPost(int $postId): int
    {
        return (int) $this->createQueryBuilder('l')
            ->select('COUNT(l.id)')
            ->andWhere('l.post = :postId')
            ->setParameter('postId', $postId)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function save(PostLike $like): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($like);
        $entityManager->flush();
    }

    public function delete(PostLike $like): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($like);
        $entityManager->flush();
    }
}
