<?php

namespace App\Controller\Api;

use App\Entity\Review;
use App\Repository\Contract\ReviewRepositoryInterface;
use App\Service\Review\ReviewService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class ReviewController extends AbstractController
{
    public function __construct(
        private readonly ReviewService $reviewService,
        private readonly ReviewRepositoryInterface $reviewRepository,
    ) {}

    #[Route('/api/v1/sessions/{id}/review', name: 'create_session_review', methods: ['POST'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/sessions/{id}/reviews', name: 'create_review', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function createReview(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $review = $this->reviewService->createReview($id, $payload);

            return $this->json(
                $this->buildResponse(false, 'Review created successfully.', $this->serializeReview($review)),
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

    #[Route('/api/v1/sessions/{id}/review', name: 'get_session_review', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getSessionReview(int $id): JsonResponse
    {
        try {
            $user = $this->getUser();
            if ($user === null) {
                return $this->json(
                    $this->buildResponse(true, 'Unauthorized.', null),
                    Response::HTTP_UNAUTHORIZED
                );
            }

            $reviewerId = method_exists($user, 'getId') ? $user->getId() : null;
            if ($reviewerId === null) {
                return $this->json(
                    $this->buildResponse(true, 'Unauthorized.', null),
                    Response::HTTP_UNAUTHORIZED
                );
            }

            $review = $this->reviewRepository->findBySessionAndReviewer($id, $reviewerId);

            if ($review === null) {
                return $this->json(
                    $this->buildResponse(true, 'No review found for this session.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Review fetched successfully.', $this->serializeReview($review)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/users/{identifier}/reviews', name: 'get_user_reviews', methods: ['GET'])]
    public function getUserReviews(string $identifier): JsonResponse
    {
        try {
            $result = is_numeric($identifier)
                ? $this->reviewService->getUserReviews((int) $identifier)
                : $this->reviewService->getUserReviewsBySlug($identifier);

            if ($result === null) {
                return $this->json(
                    $this->buildResponse(true, 'User not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Reviews fetched successfully.', [
                    'reviews' => array_map(
                        fn(Review $review): array => $this->serializeReview($review),
                        $result['reviews']
                    ),
                    'averageRating' => $result['averageRating'],
                    'count' => $result['count'],
                ]),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializeReview(Review $review): array
    {
        return [
            'id' => $review->getId(),
            'session' => [
                'id' => $review->getSession()?->getId(),
                'title' => $review->getSession()?->getTitle(),
            ],
            'reviewer' => [
                'id' => $review->getReviewer()?->getId(),
                'username' => $review->getReviewer()?->getUsername(),
            ],
            'reviewee' => [
                'id' => $review->getReviewee()?->getId(),
                'username' => $review->getReviewee()?->getUsername(),
            ],
            'rating' => $review->getRating(),
            'comment' => $review->getComment(),
            'createdAt' => $review->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $review->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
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
