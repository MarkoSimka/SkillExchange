<?php

namespace App\Controller\Api;

use App\Entity\User;
use App\Service\User\AuthService;
use App\Service\User\UserService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Exception\BadCredentialsException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/api/v1/auth')]
final class AuthController extends AbstractController
{
    public function __construct(
        private readonly UserService $userService,
        private readonly AuthService $authService,
        private readonly JWTTokenManagerInterface $jwtTokenManager
    ) {
    }

    #[Route('/register', name: 'auth_register', methods: ['POST'])]
    public function register(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();

            if (
                !isset($payload['username'], $payload['email'], $payload['password']) ||
                trim((string) $payload['username']) === '' ||
                trim((string) $payload['email']) === '' ||
                trim((string) $payload['password']) === ''
            ) {
                return $this->json(
                    $this->buildResponse(true, 'username, email and password are required.', null),
                    Response::HTTP_BAD_REQUEST
                );
            }

            $user = $this->userService->register($payload);

            return $this->json(
                $this->buildResponse(false, 'User registered successfully.', $this->serializeUser($user)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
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

    #[Route('/login', name: 'auth_login', methods: ['POST'])]
    public function login(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();

            if (
                !isset($payload['email'], $payload['password']) ||
                trim((string) $payload['email']) === '' ||
                trim((string) $payload['password']) === ''
            ) {
                return $this->json(
                    $this->buildResponse(true, 'email and password are required.', null),
                    Response::HTTP_BAD_REQUEST
                );
            }

            $user = $this->authService->authenticate((string) $payload['email'], (string) $payload['password']);
            $token = $this->jwtTokenManager->create($user);

            return $this->json(
                $this->buildResponse(false, 'Authentication successful.', [
                    'token' => $token,
                    'user' => $this->serializeUser($user),
                ]),
                Response::HTTP_OK
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
                Response::HTTP_BAD_REQUEST
            );
        } catch (BadCredentialsException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid credentials.', null),
                Response::HTTP_UNAUTHORIZED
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
