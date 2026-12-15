<?php

namespace App\Service\Community;

use App\Entity\PostComment;
use App\Entity\PostLike;
use App\Entity\User;
use App\Repository\Contract\CommunityPostRepositoryInterface;
use App\Repository\Contract\PostCommentRepositoryInterface;
use App\Repository\Contract\PostLikeRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class PostEngagementService
{
    public function __construct(
        private readonly CommunityPostRepositoryInterface $postRepository,
        private readonly PostLikeRepositoryInterface $postLikeRepository,
        private readonly PostCommentRepositoryInterface $postCommentRepository,
        private readonly Security $security
    ) {}

    public function likePost(int $postId): PostLike
    {
        $post = $this->postRepository->findById($postId);
        if ($post === null) {
            throw new \InvalidArgumentException('Post not found.');
        }

        $user = $this->requireCurrentUser();

        if ($this->postLikeRepository->findByPostAndUser($postId, $user->getId()) !== null) {
            throw new \InvalidArgumentException('You have already liked this post.');
        }

        $like = new PostLike();
        $like->setPost($post);
        $like->setUser($user);
        $like->setCreatedAt(new \DateTime());

        $this->postLikeRepository->save($like);

        return $like;
    }

    public function unlikePost(int $postId): bool
    {
        $user = $this->requireCurrentUser();

        $like = $this->postLikeRepository->findByPostAndUser($postId, $user->getId());
        if ($like === null) {
            return false;
        }

        $this->postLikeRepository->delete($like);

        return true;
    }

    public function getLikeCount(int $postId): int
    {
        return $this->postLikeRepository->countByPost($postId);
    }

    /**
     * @return PostComment[]
     */
    public function getComments(int $postId): array
    {
        return $this->postCommentRepository->findByPost($postId);
    }

    public function getCommentCount(int $postId): int
    {
        return $this->postCommentRepository->countByPost($postId);
    }

    public function addComment(int $postId, array $data): PostComment
    {
        $post = $this->postRepository->findById($postId);
        if ($post === null) {
            throw new \InvalidArgumentException('Post not found.');
        }

        $author = $this->requireCurrentUser();

        $content = trim((string) ($data['content'] ?? ''));
        if ($content === '') {
            throw new \InvalidArgumentException('content is required.');
        }

        $comment = new PostComment();
        $comment->setPost($post);
        $comment->setAuthor($author);
        $comment->setContent($content);

        $now = new \DateTime();
        $comment->setCreatedAt($now);
        $comment->setUpdatedAt($now);

        $this->postCommentRepository->save($comment);

        return $comment;
    }

    public function updateComment(int $commentId, array $data): ?PostComment
    {
        $comment = $this->postCommentRepository->findById($commentId);
        if ($comment === null) {
            return null;
        }

        $this->assertCommentAuthor($comment);

        $content = trim((string) ($data['content'] ?? ''));
        if ($content === '') {
            throw new \InvalidArgumentException('content is required.');
        }

        $comment->setContent($content);
        $comment->setUpdatedAt(new \DateTime());

        $this->postCommentRepository->save($comment);

        return $comment;
    }

    public function deleteComment(int $commentId): bool
    {
        $comment = $this->postCommentRepository->findById($commentId);
        if ($comment === null) {
            return false;
        }

        $this->assertCommentAuthor($comment);
        $this->postCommentRepository->delete($comment);

        return true;
    }

    private function assertCommentAuthor(PostComment $comment): void
    {
        $user = $this->requireCurrentUser();
        if ($comment->getAuthor()?->getId() !== $user->getId()) {
            throw new AccessDeniedException('You are not allowed to modify this comment.');
        }
    }

    private function requireCurrentUser(): User
    {
        $user = $this->security->getUser();
        if (!$user instanceof User) {
            throw new AccessDeniedException('Unauthorized.');
        }

        return $user;
    }
}
