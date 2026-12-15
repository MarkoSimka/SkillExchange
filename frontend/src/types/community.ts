import type { UserSummary } from './user';

export interface PostComment {
  id: number;
  content: string;
  author: UserSummary;
  createdAt: string;
}

export interface CommunityPost {
  id: number;
  content: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt?: string;
  author: UserSummary;
  likeCount: number;
  commentCount: number;
  liked?: boolean;
}

export interface CreatePostRequest {
  content: string;
  imageUrl?: string;
}

export interface CreateCommentRequest {
  content: string;
}

export interface SuggestedConnection {
  id: number;
  username: string;
  title?: string;
  avatarUrl?: string;
}

export interface TrendingTopic {
  label: string;
  postCount: string;
}
