import { apiClient } from "./client";
import type {
  Review,
  CreateReviewRequest,
  UserReviewsResponse,
} from "../types/review";

export const reviewsApi = {
  async getUserReviews(
    identifier: string | number,
  ): Promise<UserReviewsResponse> {
    const raw = await apiClient.get<{
      reviews: Review[];
      averageRating: number | null;
      count: number;
    }>(`/users/${identifier}/reviews`);

    return {
      reviews: raw?.reviews ?? [],
      averageRating: raw?.averageRating ?? null,
      count: raw?.count ?? 0,
    };
  },

  async createReview(
    sessionId: number,
    data: CreateReviewRequest,
  ): Promise<Review> {
    return apiClient.post<Review>(`/sessions/${sessionId}/reviews`, data);
  },

  async getSessionReview(sessionId: number): Promise<Review | null> {
    try {
      return await apiClient.get<Review>(`/sessions/${sessionId}/review`);
    } catch {
      return null;
    }
  },
};
