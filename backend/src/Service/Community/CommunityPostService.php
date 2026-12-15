<?php

namespace App\Service\Community;

use App\Entity\CommunityPost;
use App\Entity\User;
use App\Repository\Contract\CommunityPostRepositoryInterface;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

class CommunityPostService
{
    public function __construct(
        private readonly CommunityPostRepositoryInterface $postRepository,
        private readonly Security $security
    ) {}

    /**
     * @return CommunityPost[]
     */
    public function getAllPosts(): array
    {
        return $this->postRepository->findAllPosts();
    }

    public function getPostById(int $id): ?CommunityPost
    {
        return $this->postRepository->findById($id);
    }

    /**
     * @return CommunityPost[]
     */
    public function getPostsByAuthor(int $authorId): array
    {
        return $this->postRepository->findByAuthor($authorId);
    }

    public function createPost(array $data): CommunityPost
    {
        $author = $this->requireCurrentUser();

        $content = trim((string) ($data['content'] ?? ''));
        if ($content === '') {
            throw new \InvalidArgumentException('content is required.');
        }

        $post = new CommunityPost();
        $post->setAuthor($author);
        $post->setContent($content);
        $post->setImageUrl(!empty($data['imageUrl']) ? (string) $data['imageUrl'] : null);

        $now = new \DateTime();
        $post->setCreatedAt($now);
        $post->setUpdatedAt($now);

        $this->postRepository->save($post);

        return $post;
    }

    public function updatePost(int $id, array $data): ?CommunityPost
    {
        $post = $this->postRepository->findById($id);
        if ($post === null) {
            return null;
        }

        $this->assertAuthor($post);

        if (array_key_exists('content', $data)) {
            $content = trim((string) $data['content']);
            if ($content === '') {
                throw new \InvalidArgumentException('content is required.');
            }

            $post->setContent($content);
        }

        if (array_key_exists('imageUrl', $data)) {
            $post->setImageUrl($data['imageUrl'] !== null ? (string) $data['imageUrl'] : null);
        }

        $post->setUpdatedAt(new \DateTime());

        $this->postRepository->save($post);

        return $post;
    }

    public function deletePost(int $id): bool
    {
        $post = $this->postRepository->findById($id);
        if ($post === null) {
            return false;
        }

        $this->assertAuthor($post);
        $this->postRepository->delete($post);

        return true;
    }

    private function assertAuthor(CommunityPost $post): void
    {
        $user = $this->requireCurrentUser();
        if ($post->getAuthor()?->getId() !== $user->getId()) {
            throw new AccessDeniedException('You are not allowed to modify this post.');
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
