<?php

namespace App\Repository\Doctrine;

use App\Entity\CommunityPost;
use App\Repository\Contract\CommunityPostRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineCommunityPostRepository extends ServiceEntityRepository implements CommunityPostRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, CommunityPost::class);
    }

    public function findById(int $id): ?CommunityPost
    {
        return $this->find($id);
    }

    /**
     * @return CommunityPost[]
     */
    public function findAllPosts(): array
    {
        return $this->findBy([], ['createdAt' => 'DESC']);
    }

    /**
     * @return CommunityPost[]
     */
    public function findByAuthor(int $authorId): array
    {
        return $this->findBy(['author' => $authorId], ['createdAt' => 'DESC']);
    }

    public function save(CommunityPost $post): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($post);
        $entityManager->flush();
    }

    public function delete(CommunityPost $post): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($post);
        $entityManager->flush();
    }
}
