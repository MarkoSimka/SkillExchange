<?php

namespace App\Repository\Contract;

use App\Entity\PostLike;

interface PostLikeRepositoryInterface
{
    public function findByPostAndUser(int $postId, int $userId): ?PostLike;

    public function countByPost(int $postId): int;

    public function save(PostLike $like): void;

    public function delete(PostLike $like): void;
}
