<?php

namespace App\Controller\Api;

use App\Entity\FileMetadata;
use App\Entity\User;
use App\Repository\Contract\FileMetadataRepositoryInterface;
use App\Service\Storage\FileStorageInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class FileUploadController extends AbstractController
{
    public function __construct(
        private readonly FileStorageInterface $fileStorage,
        private readonly FileMetadataRepositoryInterface $fileMetadataRepository,
        private readonly Security $security
    ) {}

    #[Route('/api/v1/files/upload', name: 'upload_file', methods: ['POST'])]
    public function upload(Request $request): JsonResponse
    {
        try {
            $user = $this->security->getUser();
            if (!$user instanceof User) {
                throw new AccessDeniedException('Unauthorized.');
            }

            /** @var UploadedFile|null $file */
            $file = $request->files->get('file');
            if ($file === null) {
                return $this->json(
                    $this->buildResponse(true, 'File is required.', null),
                    Response::HTTP_BAD_REQUEST
                );
            }

            $folder = (string) ($request->request->get('folder') ?? 'uploads');
            $stored = $this->fileStorage->store($file, $folder);

            $metadata = new FileMetadata();
            $metadata->setUser($user);
            $metadata->setOriginalFilename($stored['originalName']);
            $metadata->setStoredKey($stored['storedKey']);
            $metadata->setMimeType($stored['mimeType']);
            $metadata->setFileSize($stored['size']);
            $metadata->setCreatedAt(new \DateTime());

            $this->fileMetadataRepository->save($metadata);

            return $this->json(
                $this->buildResponse(false, 'File uploaded successfully.', [
                    'id' => $metadata->getId(),
                    'url' => $stored['url'],
                    'originalName' => $metadata->getOriginalFilename(),
                    'storedKey' => $metadata->getStoredKey(),
                    'mimeType' => $metadata->getMimeType(),
                    'size' => $metadata->getFileSize(),
                ]),
                Response::HTTP_CREATED
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function buildResponse(bool $error, string $message, mixed $result): array
    {
        return [
            'error' => $error,
            'data' => [
                'message' => $message,
                'result' => $result,
            ],
        ];
    }
}
