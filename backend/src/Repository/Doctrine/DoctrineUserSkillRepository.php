<?php

namespace App\Repository\Doctrine;

use App\Entity\UserSkill;
use App\Repository\Contract\UserSkillRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineUserSkillRepository extends ServiceEntityRepository implements UserSkillRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, UserSkill::class);
    }

    /**
     * @return UserSkill[]
     */
    public function findAllUserSkills(): array
    {
        return $this->findAll();
    }

    public function findById(int $id): ?UserSkill
    {
        return $this->find($id);
    }

    /**
     * @return UserSkill[]
     */
    public function findByUser(int $userId): array
    {
        return $this->findBy(['user' => $userId]);
    }

    /**
     * @return UserSkill[]
     */
    public function findBySkill(int $skillId): array
    {
        return $this->findBy(['skill' => $skillId]);
    }

    public function findByUserSkillAndIntent(int $userId, int $skillId, string $intent): ?UserSkill
    {
        return $this->findOneBy(['user' => $userId, 'skill' => $skillId, 'intent' => $intent]);
    }

    public function save(UserSkill $userSkill): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($userSkill);
        $entityManager->flush();
    }

    public function delete(UserSkill $userSkill): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($userSkill);
        $entityManager->flush();
    }
}
