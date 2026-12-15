<?php

namespace App\Repository\Doctrine;

use App\Entity\Skill;
use App\Repository\Contract\SkillRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineSkillRepository extends ServiceEntityRepository implements SkillRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, Skill::class);
    }

    /**
     * @return Skill[]
     */
    public function findAllSkills(): array
    {
        return $this->findAll();
    }

    public function findById(int $id): ?Skill
    {
        return $this->find($id);
    }

    public function findByName(string $name): ?Skill
    {
        return $this->findOneBy(['name' => $name]);
    }

    public function save(Skill $skill): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($skill);
        $entityManager->flush();
    }

    public function delete(Skill $skill): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($skill);
        $entityManager->flush();
    }
}