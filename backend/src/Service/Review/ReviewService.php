<?php

namespace App\Service\Review;

use App\Entity\Enum\SessionStatus;
use App\Entity\Review;
use App\Repository\Contract\ReviewRepositoryInterface;
use App\Repository\Contract\SessionRepositoryInterface;
use App\Repository\Contract\UserRepositoryInterface;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class ReviewService
{
    public function __construct(
        private readonly ReviewRepositoryInterface $reviewRepository,
        private readonly SessionRepositoryInterface $sessionRepository,
        private readonly UserRepositoryInterface $userRepository
    ) {}

    public function createReview(int $sessionId, array $data): Review
    {
        $session = $this->sessionRepository->findById($sessionId);
        if ($session === null) {
            throw new \InvalidArgumentException('Session not found.');
        }

        if ($session->getStatus() !== SessionStatus::Completed) {
            throw new \InvalidArgumentException('Only completed sessions can be reviewed.');
        }

        $reviewerId = $this->requireIntField($data, 'reviewerId');
        $learner = $session->getLearner();
        $mentor = $session->getMentor();

        if ($learner?->getId() === $reviewerId) {
            $reviewer = $learner;
            $reviewee = $mentor;
        } elseif ($mentor?->getId() === $reviewerId) {
            $reviewer = $mentor;
            $reviewee = $learner;
        } else {
            throw new AccessDeniedException('Reviewer must be a participant in the session.');
        }

        if ($this->reviewRepository->findBySessionAndReviewer($sessionId, $reviewerId) !== null) {
            throw new \InvalidArgumentException('You have already reviewed this session.');
        }

        $rating = $this->resolveRating($data);

        $review = new Review();
        $review->setSession($session);
        $review->setReviewer($reviewer);
        $review->setReviewee($reviewee);
        $review->setRating($rating);
        $review->setComment(!empty($data['comment']) ? (string) $data['comment'] : null);

        $now = new \DateTime();
        $review->setCreatedAt($now);
        $review->setUpdatedAt($now);

        $this->reviewRepository->save($review);

        return $review;
    }

    /**
     * @return array{reviews: Review[], averageRating: ?float, count: int}|null
     */
    public function getUserReviews(int $userId): ?array
    {
        if ($this->userRepository->findById($userId) === null) {
            return null;
        }

        return [
            'reviews' => $this->reviewRepository->findByReviewee($userId),
            'averageRating' => $this->reviewRepository->getAverageRatingForReviewee($userId),
            'count' => $this->reviewRepository->countForReviewee($userId),
        ];
    }

    /**
     * @return array{reviews: Review[], averageRating: ?float, count: int}|null
     */
    public function getUserReviewsBySlug(string $slug): ?array
    {
        $user = $this->userRepository->findBySlug($slug);
        if ($user === null || $user->getId() === null) {
            return null;
        }

        return $this->getUserReviews($user->getId());
    }

    private function resolveRating(array $data): float
    {
        if (!isset($data['rating']) || !is_numeric($data['rating'])) {
            throw new \InvalidArgumentException('rating is required.');
        }

        $rating = (float) $data['rating'];
        if ($rating < 0 || $rating > 5) {
            throw new \InvalidArgumentException('rating must be between 0 and 5.');
        }

        if (fmod($rating * 2, 1.0) !== 0.0) {
            throw new \InvalidArgumentException('rating must be in half-step increments (e.g. 0, 0.5, 1, ..., 5).');
        }

        return $rating;
    }

    private function requireIntField(array $data, string $field): int
    {
        if (!isset($data[$field]) || !is_numeric($data[$field])) {
            throw new \InvalidArgumentException(\sprintf('%s is required.', $field));
        }

        return (int) $data[$field];
    }
}
