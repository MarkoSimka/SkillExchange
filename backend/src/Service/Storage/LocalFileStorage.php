<?php

namespace App\Service\Storage;

use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\File\UploadedFile;

class LocalFileStorage implements FileStorageInterface
{
    private readonly string $publicDir;

    public function __construct(
        #[Autowire('%kernel.project_dir%/public')]
        string $publicDir
    ) {
        $this->publicDir = $publicDir;
    }

    public function store(UploadedFile $file, string $folder = 'uploads'): array
    {
        $targetDir = $this->publicDir . '/' . trim($folder, '/');
        if (!is_dir($targetDir)) {
            mkdir($targetDir, 0777, true);
        }

        $extension = $file->guessExtension() ?? 'bin';
        $storedFilename = \sprintf('%s-%s.%s', uniqid('file_', true), bin2hex(random_bytes(4)), $extension);

        $originalName = $file->getClientOriginalName();
        $mimeType = $file->getClientMimeType() ?? 'application/octet-stream';
        $size = $file->getSize() ?: 0;

        $file->move($targetDir, $storedFilename);

        $storedKey = trim($folder, '/') . '/' . $storedFilename;
        $url = '/' . $storedKey;

        return [
            'originalName' => $originalName,
            'storedKey' => $storedKey,
            'mimeType' => $mimeType,
            'size' => $size,
            'url' => $url,
        ];
    }

    public function delete(string $storedKey): bool
    {
        $path = $this->publicDir . '/' . ltrim($storedKey, '/');
        if (file_exists($path)) {
            return unlink($path);
        }

        return false;
    }

    public function getUrl(string $storedKey): string
    {
        return '/' . ltrim($storedKey, '/');
    }
}
