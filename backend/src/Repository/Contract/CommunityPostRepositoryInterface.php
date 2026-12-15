<?php

namespace App\Repository\Contract;

use App\Entity\CommunityPost;

interface CommunityPostRepositoryInterface
{
    public function findById(int $id): ?CommunityPost;

    /**
     * @return CommunityPost[]
     */
    public function findAllPosts(): array;

    /**
     * @return CommunityPost[]
     */
    public function findByAuthor(int $authorId): array;

    public function save(CommunityPost $post): void;

    public function delete(CommunityPost $post): void;
}
