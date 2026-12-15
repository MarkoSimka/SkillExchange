<?php

namespace App\Controller\Api;

use App\Entity\Enum\UserSkillIntent;
use App\Entity\User;
use App\Entity\UserSkill;
use App\Service\User\UserService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Repository\Contract\ReviewRepositoryInterface;
use App\Repository\Contract\SessionRepositoryInterface;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;
use Symfony\Component\Security\Core\Exception\UserNotFoundException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/users')]
final class UserController extends AbstractController
{
    public function __construct(
        private readonly UserService $userService,
        private readonly ReviewRepositoryInterface $reviewRepository,
        private readonly SessionRepositoryInterface $sessionRepository
    ) {}

    #[Route('/me', name: 'get_current_user', methods: ['GET'])]
    public function getMe(): JsonResponse
    {
        try {
            $user = $this->userService->getCurrentUser();

            return $this->json(
                $this->buildResponse(false, 'Current user fetched successfully.', $this->serializeUser($user)),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException) {
            return $this->json(
                $this->buildResponse(true, 'Unauthorized.', null),
                Response::HTTP_FORBIDDEN
            );
        } catch (UserNotFoundException) {
            return $this->json(
                $this->buildResponse(true, 'User not found.', null),
                Response::HTTP_NOT_FOUND
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/me', name: 'update_current_user', methods: ['PUT', 'PATCH'])]
    public function updateMe(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $user = $this->userService->getCurrentUser();
            $updatedUser = $this->userService->updateUser($user, $payload);

            return $this->json(
                $this->buildResponse(false, 'User updated successfully.', $this->serializeUser($updatedUser)),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (AccessDeniedException) {
            return $this->json(
                $this->buildResponse(true, 'Unauthorized.', null),
                Response::HTTP_FORBIDDEN
            );
        } catch (UserNotFoundException) {
            return $this->json(
                $this->buildResponse(true, 'User not found.', null),
                Response::HTTP_NOT_FOUND
            );
        } catch (UniqueConstraintViolationException) {
            return $this->json(
                $this->buildResponse(true, 'Username or email already exists.', null),
                Response::HTTP_BAD_REQUEST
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

    #[Route('/me', name: 'delete_current_user', methods: ['DELETE'])]
    public function deleteMe(): JsonResponse
    {
        try {
            $user = $this->userService->getCurrentUser();
            $this->userService->deleteUser($user);

            return $this->json(
                $this->buildResponse(false, 'User deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException) {
            return $this->json(
                $this->buildResponse(true, 'Unauthorized.', null),
                Response::HTTP_FORBIDDEN
            );
        } catch (UserNotFoundException) {
            return $this->json(
                $this->buildResponse(true, 'User not found.', null),
                Response::HTTP_NOT_FOUND
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('', name: 'get_users', methods: ['GET'])]
    public function getUsers(): JsonResponse
    {
        try {
            $users = $this->userService->getAllUsers();

            return $this->json(
                $this->buildResponse(false, 'Users fetched successfully.', array_map(
                    fn(User $user): array => $this->serializeUser($user),
                    $users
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

    #[Route('/{slug}', name: 'get_user_by_slug', methods: ['GET'], requirements: ['slug' => '[a-z0-9-]+'])]
    public function getUserBySlug(string $slug): JsonResponse
    {
        try {
            $user = $this->userService->getUserBySlug($slug);

            if ($user === null) {
                return $this->json(
                    $this->buildResponse(true, 'User not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User fetched successfully.', $this->serializeUser($user)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('', name: 'create_user', methods: ['POST'])]
    public function createUser(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $user = $this->userService->createUser($payload);

            return $this->json(
                $this->buildResponse(false, 'User created successfully.', $this->serializeUser($user)),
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

    #[Route('/{id}', name: 'update_user', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateUser(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $user = $this->userService->updateUserById($id, $payload);

            if ($user === null) {
                return $this->json(
                    $this->buildResponse(true, 'User not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User updated successfully.', $this->serializeUser($user)),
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

    #[Route('/{id}', name: 'delete_user', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteUser(int $id): JsonResponse
    {
        try {
            $deleted = $this->userService->deleteUserById($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'User not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'User deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeUser(User $user): array
    {
        $teachingSkills = [];
        $learningSkills = [];
        foreach ($user->getUserSkills() as $us) {
            $item = [
                'id' => $us->getId(),
                'skillId' => $us->getSkill()?->getId(),
                'name' => $us->getSkill()?->getName(),
                'category' => $us->getSkill()?->getCategory(),
                'level' => $us->getLevel()?->value,
                'intent' => $us->getIntent()?->value,
            ];
            if ($us->getIntent() === UserSkillIntent::Teach) {
                $teachingSkills[] = $item;
            } else {
                $learningSkills[] = $item;
            }
        }

        $userId = $user->getId();
        $avgRating = $userId !== null ? $this->reviewRepository->getAverageRatingForReviewee($userId) : null;
        $sessionCount = $userId !== null ? count($this->sessionRepository->findByMentor($userId)) : 0;

        return [
            'id' => $user->getId(),
            'username' => $user->getUsername(),
            'email' => $user->getEmail(),
            'slug' => $user->getSlug(),
            'bio' => $user->getBio(),
            'title' => $user->getTitle(),
            'location' => $user->getLocation(),
            'timezone' => $user->getTimezone(),
            'avatarUrl' => $user->getAvatarUrl(),
            'isVerified' => $user->getIsVerified(),
            'rating' => $avgRating !== null ? round($avgRating, 1) : 5.0,
            'sessionCount' => $sessionCount,
            'teachingSkills' => $teachingSkills,
            'learningSkills' => $learningSkills,
            'createdAt' => $user->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $user->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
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
