<?php

namespace App\Repository\Contract;

use App\Entity\FileMetadata;

interface FileMetadataRepositoryInterface
{
    public function findById(int $id): ?FileMetadata;

    /**
     * @return FileMetadata[]
     */
    public function findByUser(int $userId): array;

    public function save(FileMetadata $fileMetadata): void;

    public function delete(FileMetadata $fileMetadata): void;
}
