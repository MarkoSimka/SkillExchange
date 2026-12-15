<?php

namespace App\Repository\Doctrine;

use App\Entity\AvailabilitySlot;
use App\Repository\Contract\AvailabilityRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineAvailabilityRepository extends ServiceEntityRepository implements AvailabilityRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, AvailabilitySlot::class);
    }

    /**
     * @return AvailabilitySlot[]
     */
    public function findAllSlots(): array
    {
        return $this->findAll();
    }

    public function findById(int $id): ?AvailabilitySlot
    {
        return $this->find($id);
    }

    /**
     * @return AvailabilitySlot[]
     */
    public function findByUser(int $userId): array
    {
        return $this->findBy(['user' => $userId]);
    }

    public function save(AvailabilitySlot $slot): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($slot);
        $entityManager->flush();
    }

    public function delete(AvailabilitySlot $slot): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($slot);
        $entityManager->flush();
    }
}
