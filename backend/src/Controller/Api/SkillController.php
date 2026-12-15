<?php

namespace App\Controller\Api;

use App\Entity\Skill;
use App\Service\Skill\SkillService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/skills')]
final class SkillController extends AbstractController
{
    public function __construct(
        private readonly SkillService $skillService
    ) {
    }

    #[Route('', name: 'get_skills', methods: ['GET'])]
    public function getSkills(): JsonResponse
    {
        try {
            $skills = $this->skillService->getAllSkills();

            return $this->json(
                $this->buildResponse(false, 'Skills fetched successfully.', array_map(
                    fn (Skill $skill): array => $this->serializeSkill($skill),
                    $skills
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

    #[Route('/{id}', name: 'get_skill', methods: ['GET'])]
    public function getSkill(int $id): JsonResponse
    {
        try {
            $skill = $this->skillService->getSkillById($id);

            if ($skill === null) {
                return $this->json(
                    $this->buildResponse(true, 'Skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Skill fetched successfully.', $this->serializeSkill($skill)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('', name: 'create_skill', methods: ['POST'])]
    public function createSkill(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $skill = $this->skillService->createSkill($payload);

            return $this->json(
                $this->buildResponse(false, 'Skill created successfully.', $this->serializeSkill($skill)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (UniqueConstraintViolationException | \InvalidArgumentException $exception) {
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

    #[Route('/{id}', name: 'update_skill', methods: ['PUT'])]
    public function updateSkill(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $skill = $this->skillService->updateSkill($id, $payload);

            if ($skill === null) {
                return $this->json(
                    $this->buildResponse(true, 'Skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Skill updated successfully.', $this->serializeSkill($skill)),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (UniqueConstraintViolationException | \InvalidArgumentException $exception) {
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

    #[Route('/{id}', name: 'delete_skill', methods: ['DELETE'])]
    public function deleteSkill(int $id): JsonResponse
    {
        try {
            $deleted = $this->skillService->deleteSkill($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Skill deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeSkill(Skill $skill): array
    {
        return [
            'id' => $skill->getId(),
            'name' => $skill->getName(),
            'category' => $skill->getCategory(),
            'description' => $skill->getDescription(),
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