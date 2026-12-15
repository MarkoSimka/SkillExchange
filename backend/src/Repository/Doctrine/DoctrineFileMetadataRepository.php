<?php

namespace App\Repository\Doctrine;

use App\Entity\FileMetadata;
use App\Repository\Contract\FileMetadataRepositoryInterface;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

class DoctrineFileMetadataRepository extends ServiceEntityRepository implements FileMetadataRepositoryInterface
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, FileMetadata::class);
    }

    public function findById(int $id): ?FileMetadata
    {
        return $this->find($id);
    }

    /**
     * @return FileMetadata[]
     */
    public function findByUser(int $userId): array
    {
        return $this->findBy(['user' => $userId], ['createdAt' => 'DESC']);
    }

    public function save(FileMetadata $fileMetadata): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->persist($fileMetadata);
        $entityManager->flush();
    }

    public function delete(FileMetadata $fileMetadata): void
    {
        $entityManager = $this->getEntityManager();
        $entityManager->remove($fileMetadata);
        $entityManager->flush();
    }
}
