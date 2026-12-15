<?php

namespace App\Service\Storage;

use Symfony\Component\HttpFoundation\File\UploadedFile;

interface FileStorageInterface
{
    /**
     * @return array{originalName: string, storedKey: string, mimeType: string, size: int, url: string}
     */
    public function store(UploadedFile $file, string $folder = 'uploads'): array;

    public function delete(string $storedKey): bool;

    public function getUrl(string $storedKey): string;
}
