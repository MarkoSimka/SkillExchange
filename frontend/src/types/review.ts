import type { UserSummary } from './user';

export interface Review {
  id: number;
  session?: {
    id: number;
    title: string;
  };
  reviewer?: UserSummary;
  reviewee?: UserSummary;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateReviewRequest {
  reviewerId?: number;
  rating: number;
  comment?: string;
}

export interface UserReviewsResponse {
  reviews: Review[];
  averageRating: number | null;
  count: number;
}
