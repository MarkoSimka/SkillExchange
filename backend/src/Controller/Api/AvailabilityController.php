<?php

namespace App\Controller\Api;

use App\Entity\AvailabilitySlot;
use App\Service\Availability\AvailabilityService;
use Doctrine\DBAL\Exception\UniqueConstraintViolationException;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class AvailabilityController extends AbstractController
{
    public function __construct(
        private readonly AvailabilityService $availabilityService
    ) {}

    #[Route('/api/v1/availability-slots', name: 'get_availability_slots', methods: ['GET'])]
    public function getSlots(Request $request): JsonResponse
    {
        try {
            $userId = $request->query->get('userId');
            $slots = $userId !== null
                ? $this->availabilityService->getSlotsByUser((int) $userId)
                : $this->availabilityService->getAllSlots();

            return $this->json(
                $this->buildResponse(false, 'Availability slots fetched successfully.', array_map(
                    fn(AvailabilitySlot $slot): array => $this->serializeSlot($slot),
                    $slots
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

    #[Route('/api/v1/users/{id}/availability', name: 'get_user_availability', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getUserAvailability(int $id): JsonResponse
    {
        try {
            $slots = $this->availabilityService->getSlotsByUser($id);

            return $this->json(
                $this->buildResponse(false, 'User availability slots fetched successfully.', array_map(
                    fn(AvailabilitySlot $slot): array => $this->serializeSlot($slot),
                    $slots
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

    #[Route('/api/v1/availability-slots/{id}', name: 'get_availability_slot', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getSlot(int $id): JsonResponse
    {
        try {
            $slot = $this->availabilityService->getSlotById($id);

            if ($slot === null) {
                return $this->json(
                    $this->buildResponse(true, 'Availability slot not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Availability slot fetched successfully.', $this->serializeSlot($slot)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/availability-slots', name: 'create_availability_slot', methods: ['POST'])]
    public function createSlot(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $slot = $this->availabilityService->createSlot($payload);

            return $this->json(
                $this->buildResponse(false, 'Availability slot created successfully.', $this->serializeSlot($slot)),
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

    #[Route('/api/v1/availability-slots/{id}', name: 'update_availability_slot', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateSlot(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $slot = $this->availabilityService->updateSlot($id, $payload);

            if ($slot === null) {
                return $this->json(
                    $this->buildResponse(true, 'Availability slot not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Availability slot updated successfully.', $this->serializeSlot($slot)),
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

    #[Route('/api/v1/availability-slots/{id}', name: 'delete_availability_slot', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteSlot(int $id): JsonResponse
    {
        try {
            $deleted = $this->availabilityService->deleteSlot($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Availability slot not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Availability slot deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeSlot(AvailabilitySlot $slot): array
    {
        return [
            'id' => $slot->getId(),
            'user' => [
                'id' => $slot->getUser()?->getId(),
                'username' => $slot->getUser()?->getUsername(),
            ],
            'dayOfWeek' => $slot->getDayOfWeek(),
            'startTime' => $slot->getStartTime()?->format('H:i'),
            'endTime' => $slot->getEndTime()?->format('H:i'),
            'timezone' => $slot->getTimezone(),
            'enabled' => $slot->isEnabled(),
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
