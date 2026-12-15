<?php

namespace App\Repository\Contract;

use App\Entity\PostComment;

interface PostCommentRepositoryInterface
{
    public function findById(int $id): ?PostComment;

    /**
     * @return PostComment[]
     */
    public function findByPost(int $postId): array;

    public function countByPost(int $postId): int;

    public function save(PostComment $comment): void;

    public function delete(PostComment $comment): void;
}
