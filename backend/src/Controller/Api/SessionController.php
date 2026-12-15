<?php

namespace App\Controller\Api;

use App\Entity\Session;
use App\Service\Session\SessionService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

#[Route('/api/v1/sessions')]
final class SessionController extends AbstractController
{
    public function __construct(
        private readonly SessionService $sessionService
    ) {}

    #[Route('', name: 'get_sessions', methods: ['GET'])]
    public function getSessions(Request $request): JsonResponse
    {
        try {
            $sessions = $this->sessionService->getAllSessions($request->query->all());

            return $this->json(
                $this->buildResponse(false, 'Sessions fetched successfully.', array_map(
                    fn(Session $session): array => $this->serializeSession($session),
                    $sessions
                )),
                Response::HTTP_OK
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

    #[Route('/{id}', name: 'get_session', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getSession(int $id): JsonResponse
    {
        try {
            $session = $this->sessionService->getSessionById($id);

            if ($session === null) {
                return $this->json(
                    $this->buildResponse(true, 'Session not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Session fetched successfully.', $this->serializeSession($session)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('', name: 'create_session', methods: ['POST'])]
    public function createSession(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $session = $this->sessionService->createSession($payload);

            return $this->json(
                $this->buildResponse(false, 'Session created successfully.', $this->serializeSession($session)),
                Response::HTTP_CREATED
            );
        } catch (JsonException) {
            return $this->json(
                $this->buildResponse(true, 'Invalid JSON payload.', null),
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

    #[Route('/{id}/accept', name: 'accept_session', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function acceptSession(int $id, Request $request): JsonResponse
    {
        return $this->transition($id, $request, fn(int $id, array $payload) => $this->sessionService->acceptSession($id, $payload), 'accepted');
    }

    #[Route('/{id}/decline', name: 'decline_session', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function declineSession(int $id, Request $request): JsonResponse
    {
        return $this->transition($id, $request, fn(int $id, array $payload) => $this->sessionService->declineSession($id, $payload), 'declined');
    }

    #[Route('/{id}/reschedule', name: 'reschedule_session', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function rescheduleSession(int $id, Request $request): JsonResponse
    {
        return $this->transition($id, $request, fn(int $id, array $payload) => $this->sessionService->rescheduleSession($id, $payload), 'rescheduled');
    }

    #[Route('/{id}/cancel', name: 'cancel_session', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function cancelSession(int $id, Request $request): JsonResponse
    {
        return $this->transition($id, $request, fn(int $id, array $payload) => $this->sessionService->cancelSession($id, $payload), 'cancelled');
    }

    #[Route('/{id}/complete', name: 'complete_session', methods: ['PATCH'], requirements: ['id' => '\d+'])]
    public function completeSession(int $id, Request $request): JsonResponse
    {
        return $this->transition($id, $request, fn(int $id, array $payload) => $this->sessionService->completeSession($id, $payload), 'completed');
    }

    #[Route('/{id}/join', name: 'join_session', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function joinSession(int $id, Request $request): JsonResponse
    {
        try {
            $payload = [];
            try {
                $payload = $request->toArray();
            } catch (\Throwable) {
                // optional body
            }

            $result = $this->sessionService->joinSession($id, $payload);

            return $this->json(
                $this->buildResponse(false, 'Session joined successfully.', [
                    'session' => $this->serializeSession($result['session']),
                    'joinUrl' => $result['joinUrl'],
                    'meetingRoom' => \sprintf('skillexchange-session-%d', $result['session']->getId()),
                ]),
                Response::HTTP_OK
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

    /**
     * @param callable(int, array<string, mixed>): ?Session $handler
     */
    private function transition(int $id, Request $request, callable $handler, string $verb): JsonResponse
    {
        try {
            $payload = [];
            $content = $request->getContent();
            if ($content !== '' && $content !== null) {
                $payload = $request->toArray();
            }
            $session = $handler($id, $payload);

            if ($session === null) {
                return $this->json(
                    $this->buildResponse(true, 'Session not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, \sprintf('Session %s successfully.', $verb), $this->serializeSession($session)),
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

    private function serializeSession(Session $session): array
    {
        return [
            'id' => $session->getId(),
            'learner' => [
                'id' => $session->getLearner()?->getId(),
                'username' => $session->getLearner()?->getUsername(),
                'avatarUrl' => $session->getLearner()?->getAvatarUrl(),
                'title' => $session->getLearner()?->getTitle(),
                'slug' => $session->getLearner()?->getSlug(),
            ],
            'mentor' => [
                'id' => $session->getMentor()?->getId(),
                'username' => $session->getMentor()?->getUsername(),
                'avatarUrl' => $session->getMentor()?->getAvatarUrl(),
                'title' => $session->getMentor()?->getTitle(),
                'slug' => $session->getMentor()?->getSlug(),
            ],
            'skill' => [
                'id' => $session->getSkill()?->getId(),
                'name' => $session->getSkill()?->getName(),
            ],
            'title' => $session->getTitle(),
            'notes' => $session->getNotes(),
            'scheduledAt' => $session->getScheduledAt()?->format(\DateTimeInterface::ATOM),
            'duration' => $session->getDuration(),
            'meetingUrl' => $session->getMeetingUrl(),
            'meetingRoom' => $session->getId() ? \sprintf('skillexchange-session-%d', $session->getId()) : null,
            'status' => $session->getStatus()->value,
            'createdAt' => $session->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $session->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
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
