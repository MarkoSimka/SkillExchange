<?php

namespace App\Controller\Api;

use App\Entity\Project;
use App\Service\Project\ProjectService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class ProjectController extends AbstractController
{
    public function __construct(
        private readonly ProjectService $projectService
    ) {}

    #[Route('/api/v1/users/{userId}/projects', name: 'get_user_projects', methods: ['GET'], requirements: ['userId' => '\d+'])]
    public function getUserProjects(int $userId): JsonResponse
    {
        try {
            $projects = $this->projectService->getProjectsByUser($userId);

            return $this->json(
                $this->buildResponse(false, 'Projects fetched successfully.', array_map(
                    fn(Project $project): array => $this->serializeProject($project),
                    $projects
                )),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/projects/{id}', name: 'get_project', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getProject(int $id): JsonResponse
    {
        try {
            $project = $this->projectService->getProjectById($id);

            if ($project === null) {
                return $this->json(
                    $this->buildResponse(true, 'Project not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Project fetched successfully.', $this->serializeProject($project)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/projects', name: 'create_project', methods: ['POST'])]
    public function createProject(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $project = $this->projectService->createProject($payload);

            return $this->json(
                $this->buildResponse(false, 'Project created successfully.', $this->serializeProject($project)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\InvalidArgumentException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/projects/{id}', name: 'update_project', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateProject(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $project = $this->projectService->updateProject($id, $payload);

            if ($project === null) {
                return $this->json(
                    $this->buildResponse(true, 'Project not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Project updated successfully.', $this->serializeProject($project)),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\InvalidArgumentException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/projects/{id}', name: 'delete_project', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteProject(int $id): JsonResponse
    {
        try {
            $deleted = $this->projectService->deleteProject($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Project not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Project deleted successfully.', null),
                Response::HTTP_OK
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

    private function serializeProject(Project $project): array
    {
        return [
            'id' => $project->getId(),
            'user' => [
                'id' => $project->getUser()?->getId(),
                'username' => $project->getUser()?->getUsername(),
            ],
            'title' => $project->getTitle(),
            'description' => $project->getDescription(),
            'imageUrl' => $project->getImageUrl(),
            'openSource' => $project->isOpenSource(),
            'tags' => $project->getTags() ?? [],
            'createdAt' => $project->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $project->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
        ];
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
