<?php

namespace App\Repository\Contract;

use App\Entity\Review;

interface ReviewRepositoryInterface
{
    public function findById(int $id): ?Review;

    public function findBySessionAndReviewer(int $sessionId, int $reviewerId): ?Review;

    /**
     * @return Review[]
     */
    public function findByReviewee(int $revieweeId): array;

    public function getAverageRatingForReviewee(int $revieweeId): ?float;

    public function countForReviewee(int $revieweeId): int;

    public function save(Review $review): void;
}
