<?php

namespace App\Controller\Api;

use App\Entity\UserSkill;
use App\Service\UserSkill\UserSkillService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/user-skills')]
final class UserSkillController extends AbstractController
{
    public function __construct(
        private readonly UserSkillService $userSkillService
    ) {}

    #[Route('', name: 'get_user_skills', methods: ['GET'])]
    public function getUserSkills(Request $request): JsonResponse
    {
        try {
            $userId = $request->query->get('userId');
            $skillId = $request->query->get('skillId');

            if ($userId !== null) {
                $userSkills = $this->userSkillService->getUserSkillsByUser((int) $userId);
            } elseif ($skillId !== null) {
                $userSkills = $this->userSkillService->getUserSkillsBySkill((int) $skillId);
            } else {
                $userSkills = $this->userSkillService->getAllUserSkills();
            }

            return $this->json(
                $this->buildResponse(false, 'User skills fetched successfully.', array_map(
                    fn(UserSkill $userSkill): array => $this->serializeUserSkill($userSkill),
                    $userSkills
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

    #[Route('/{id}', name: 'get_user_skill', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getUserSkill(int $id): JsonResponse
    {
        try {
            $userSkill = $this->userSkillService->getUserSkillById($id);

            if ($userSkill === null) {
                return $this->json(
                    $this->buildResponse(true, 'User skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User skill fetched successfully.', $this->serializeUserSkill($userSkill)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('', name: 'create_user_skill', methods: ['POST'])]
    public function createUserSkill(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $userSkill = $this->userSkillService->createUserSkill($payload);

            return $this->json(
                $this->buildResponse(false, 'User skill created successfully.', $this->serializeUserSkill($userSkill)),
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

    #[Route('/{id}', name: 'update_user_skill', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateUserSkill(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $userSkill = $this->userSkillService->updateUserSkill($id, $payload);

            if ($userSkill === null) {
                return $this->json(
                    $this->buildResponse(true, 'User skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User skill updated successfully.', $this->serializeUserSkill($userSkill)),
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

    #[Route('/{id}', name: 'delete_user_skill', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteUserSkill(int $id): JsonResponse
    {
        try {
            $deleted = $this->userSkillService->deleteUserSkill($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'User skill not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User skill deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeUserSkill(UserSkill $userSkill): array
    {
        return [
            'id' => $userSkill->getId(),
            'user' => [
                'id' => $userSkill->getUser()?->getId(),
                'username' => $userSkill->getUser()?->getUsername(),
            ],
            'skill' => [
                'id' => $userSkill->getSkill()?->getId(),
                'name' => $userSkill->getSkill()?->getName(),
            ],
            'intent' => $userSkill->getIntent()?->value,
            'level' => $userSkill->getLevel()?->value,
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
