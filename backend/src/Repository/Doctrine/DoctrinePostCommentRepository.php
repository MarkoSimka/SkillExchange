<?php

namespace App\Repository\Doctrine;

use App\Entity\PostComment;
use App\Repository\Contract\PostCommentRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrinePostCommentRepository extends ServiceEntityRepository implements PostCommentRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PostComment::class);
    }

    public function findById(int $id): ?PostComment
    {
        return $this->find($id);
    }

    /**
     * @return PostComment[]
     */
    public function findByPost(int $postId): array
    {
        return $this->findBy(['post' => $postId], ['createdAt' => 'ASC']);
    }

    public function countByPost(int $postId): int
    {
        return (int) $this->createQueryBuilder('c')
            ->select('COUNT(c.id)')
            ->andWhere('c.post = :postId')
            ->setParameter('postId', $postId)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function save(PostComment $comment): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($comment);
        $entityManager->flush();
    }

    public function delete(PostComment $comment): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($comment);
        $entityManager->flush();
    }
}
