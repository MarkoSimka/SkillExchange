<?php

namespace App\Repository\Doctrine;

use App\Entity\Connection;
use App\Repository\Contract\ConnectionRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineConnectionRepository extends ServiceEntityRepository implements ConnectionRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Connection::class);
    }

    public function findConnection(int $followerId, int $followingId): ?Connection
    {
        return $this->findOneBy(['follower' => $followerId, 'following' => $followingId]);
    }

    /**
     * @return Connection[]
     */
    public function findFollowers(int $userId): array
    {
        return $this->findBy(['following' => $userId], ['createdAt' => 'DESC']);
    }

    /**
     * @return Connection[]
     */
    public function findFollowing(int $userId): array
    {
        return $this->findBy(['follower' => $userId], ['createdAt' => 'DESC']);
    }

    public function countFollowers(int $userId): int
    {
        return (int) $this->createQueryBuilder('c')
            ->select('COUNT(c.id)')
            ->andWhere('c.following = :userId')
            ->setParameter('userId', $userId)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function countFollowing(int $userId): int
    {
        return (int) $this->createQueryBuilder('c')
            ->select('COUNT(c.id)')
            ->andWhere('c.follower = :userId')
            ->setParameter('userId', $userId)
            ->getQuery()
            ->getSingleScalarResult();
    }

    public function save(Connection $connection): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($connection);
        $entityManager->flush();
    }

    public function delete(Connection $connection): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($connection);
        $entityManager->flush();
    }
}
