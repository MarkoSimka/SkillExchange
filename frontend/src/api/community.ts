import { apiClient } from './client';
import type { CommunityPost, PostComment, CreatePostRequest, CreateCommentRequest } from '../types/community';

export const communityApi = {
  async getPosts(): Promise<CommunityPost[]> {
    return apiClient.get<CommunityPost[]>('/community/posts');
  },

  async getPost(id: number): Promise<CommunityPost> {
    return apiClient.get<CommunityPost>(`/community/posts/${id}`);
  },

  async createPost(data: CreatePostRequest): Promise<CommunityPost> {
    return apiClient.post<CommunityPost>('/community/posts', data);
  },

  async deletePost(id: number): Promise<void> {
    return apiClient.delete(`/community/posts/${id}`);
  },

  async likePost(id: number): Promise<{ likeCount: number }> {
    return apiClient.post<{ likeCount: number }>(`/community/posts/${id}/like`);
  },

  async unlikePost(id: number): Promise<{ likeCount: number }> {
    return apiClient.delete<{ likeCount: number }>(`/community/posts/${id}/like`);
  },

  async getComments(postId: number): Promise<PostComment[]> {
    return apiClient.get<PostComment[]>(`/community/posts/${postId}/comments`);
  },

  async createComment(postId: number, data: CreateCommentRequest): Promise<PostComment> {
    return apiClient.post<PostComment>(`/community/posts/${postId}/comments`, data);
  },
};
