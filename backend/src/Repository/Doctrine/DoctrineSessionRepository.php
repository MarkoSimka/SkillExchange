<?php

namespace App\Repository\Doctrine;

use App\Entity\Session;
use App\Repository\Contract\SessionRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineSessionRepository extends ServiceEntityRepository implements SessionRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Session::class);
    }

    public function findById(int $id): ?Session
    {
        return $this->find($id);
    }

    /**
     * @return Session[]
     */
    public function findAllSessions(): array
    {
        return $this->findBy([], ['scheduledAt' => 'DESC']);
    }

    /**
     * @param array{learnerId?: int, mentorId?: int, status?: string} $criteria
     *
     * @return Session[]
     */
    public function findByCriteria(array $criteria): array
    {
        $qb = $this->createQueryBuilder('s')
            ->orderBy('s.scheduledAt', 'DESC');

        if (isset($criteria['learnerId'])) {
            $qb->andWhere('s.learner = :learnerId')
                ->setParameter('learnerId', $criteria['learnerId']);
        }

        if (isset($criteria['mentorId'])) {
            $qb->andWhere('s.mentor = :mentorId')
                ->setParameter('mentorId', $criteria['mentorId']);
        }

        if (isset($criteria['status'])) {
            $qb->andWhere('s.status = :status')
                ->setParameter('status', $criteria['status']);
        }

        return $qb->getQuery()->getResult();
    }

    public function save(Session $session): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($session);
        $entityManager->flush();
    }
}
