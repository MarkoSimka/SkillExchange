<?php

namespace App\Controller\Api;

use App\Entity\CommunityPost;
use App\Entity\PostComment;
use App\Service\Community\CommunityPostService;
use App\Service\Community\PostEngagementService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Exception\JsonException;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Core\Exception\AccessDeniedException;

final class CommunityPostController extends AbstractController
{
    public function __construct(
        private readonly CommunityPostService $communityPostService,
        private readonly PostEngagementService $postEngagementService
    ) {}

    #[Route('/api/v1/community/posts', name: 'get_community_posts', methods: ['GET'])]
    #[Route('/api/v1/posts', name: 'get_posts', methods: ['GET'])]
    public function getPosts(): JsonResponse
    {
        try {
            $posts = $this->communityPostService->getAllPosts();

            return $this->json(
                $this->buildResponse(false, 'Posts fetched successfully.', array_map(
                    fn(CommunityPost $post): array => $this->serializePost($post),
                    $posts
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

    #[Route('/api/v1/users/{userId}/posts', name: 'get_user_posts', methods: ['GET'], requirements: ['userId' => '\d+'])]
    public function getUserPosts(int $userId): JsonResponse
    {
        try {
            $posts = $this->communityPostService->getPostsByAuthor($userId);

            return $this->json(
                $this->buildResponse(false, 'Posts fetched successfully.', array_map(
                    fn(CommunityPost $post): array => $this->serializePost($post),
                    $posts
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

    #[Route('/api/v1/community/posts/{id}', name: 'get_community_post', methods: ['GET'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}', name: 'get_post', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getPost(int $id): JsonResponse
    {
        try {
            $post = $this->communityPostService->getPostById($id);

            if ($post === null) {
                return $this->json(
                    $this->buildResponse(true, 'Post not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Post fetched successfully.', $this->serializePost($post)),
                Response::HTTP_OK
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/community/posts', name: 'create_community_post', methods: ['POST'])]
    #[Route('/api/v1/posts', name: 'create_post', methods: ['POST'])]
    public function createPost(Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $post = $this->communityPostService->createPost($payload);

            return $this->json(
                $this->buildResponse(false, 'Post created successfully.', $this->serializePost($post)),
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

    #[Route('/api/v1/community/posts/{id}', name: 'update_community_post', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}', name: 'update_post', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updatePost(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $post = $this->communityPostService->updatePost($id, $payload);

            if ($post === null) {
                return $this->json(
                    $this->buildResponse(true, 'Post not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Post updated successfully.', $this->serializePost($post)),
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

    #[Route('/api/v1/community/posts/{id}', name: 'delete_community_post', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}', name: 'delete_post', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deletePost(int $id): JsonResponse
    {
        try {
            $deleted = $this->communityPostService->deletePost($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Post not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Post deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/community/posts/{id}/like', name: 'like_community_post', methods: ['POST'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}/like', name: 'like_post', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function likePost(int $id): JsonResponse
    {
        try {
            $this->postEngagementService->likePost($id);

            return $this->json(
                $this->buildResponse(false, 'Post liked successfully.', [
                    'likeCount' => $this->postEngagementService->getLikeCount($id),
                ]),
                Response::HTTP_CREATED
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

    #[Route('/api/v1/community/posts/{id}/like', name: 'unlike_community_post', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}/like', name: 'unlike_post', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function unlikePost(int $id): JsonResponse
    {
        try {
            $unliked = $this->postEngagementService->unlikePost($id);

            if (!$unliked) {
                return $this->json(
                    $this->buildResponse(true, 'You have not liked this post.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Post unliked successfully.', [
                    'likeCount' => $this->postEngagementService->getLikeCount($id),
                ]),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    #[Route('/api/v1/community/posts/{id}/comments', name: 'get_community_post_comments', methods: ['GET'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}/comments', name: 'get_post_comments', methods: ['GET'], requirements: ['id' => '\d+'])]
    public function getPostComments(int $id): JsonResponse
    {
        try {
            $comments = $this->postEngagementService->getComments($id);

            return $this->json(
                $this->buildResponse(false, 'Comments fetched successfully.', array_map(
                    fn(PostComment $comment): array => $this->serializeComment($comment),
                    $comments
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

    #[Route('/api/v1/community/posts/{id}/comments', name: 'create_community_post_comment', methods: ['POST'], requirements: ['id' => '\d+'])]
    #[Route('/api/v1/posts/{id}/comments', name: 'create_post_comment', methods: ['POST'], requirements: ['id' => '\d+'])]
    public function createPostComment(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $comment = $this->postEngagementService->addComment($id, $payload);

            return $this->json(
                $this->buildResponse(false, 'Comment created successfully.', $this->serializeComment($comment)),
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

    #[Route('/api/v1/comments/{id}', name: 'update_post_comment', methods: ['PUT', 'PATCH'], requirements: ['id' => '\d+'])]
    public function updateComment(int $id, Request $request): JsonResponse
    {
        try {
            $payload = $request->toArray();
            $comment = $this->postEngagementService->updateComment($id, $payload);

            if ($comment === null) {
                return $this->json(
                    $this->buildResponse(true, 'Comment not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Comment updated successfully.', $this->serializeComment($comment)),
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

    #[Route('/api/v1/comments/{id}', name: 'delete_post_comment', methods: ['DELETE'], requirements: ['id' => '\d+'])]
    public function deleteComment(int $id): JsonResponse
    {
        try {
            $deleted = $this->postEngagementService->deleteComment($id);

            if (!$deleted) {
                return $this->json(
                    $this->buildResponse(true, 'Comment not found.', null),
                    Response::HTTP_NOT_FOUND
                );
            }

            return $this->json(
                $this->buildResponse(false, 'Comment deleted successfully.', null),
                Response::HTTP_OK
            );
        } catch (AccessDeniedException $exception) {
            return $this->json(
                $this->buildResponse(true, $exception->getMessage(), null),
                Response::HTTP_FORBIDDEN
            );
        } catch (\Throwable) {
            return $this->json(
                $this->buildResponse(true, 'Internal server error.', null),
                Response::HTTP_INTERNAL_SERVER_ERROR
            );
        }
    }

    private function serializePost(CommunityPost $post): array
    {
        return [
            'id' => $post->getId(),
            'author' => [
                'id' => $post->getAuthor()?->getId(),
                'username' => $post->getAuthor()?->getUsername(),
            ],
            'content' => $post->getContent(),
            'imageUrl' => $post->getImageUrl(),
            'hashtags' => $post->extractHashtags(),
            'likeCount' => $this->postEngagementService->getLikeCount($post->getId()),
            'commentCount' => $this->postEngagementService->getCommentCount($post->getId()),
            'createdAt' => $post->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $post->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
        ];
    }

    private function serializeComment(PostComment $comment): array
    {
        return [
            'id' => $comment->getId(),
            'postId' => $comment->getPost()?->getId(),
            'author' => [
                'id' => $comment->getAuthor()?->getId(),
                'username' => $comment->getAuthor()?->getUsername(),
            ],
            'content' => $comment->getContent(),
            'createdAt' => $comment->getCreatedAt()?->format(\DateTimeInterface::ATOM),
            'updatedAt' => $comment->getUpdatedAt()?->format(\DateTimeInterface::ATOM),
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
