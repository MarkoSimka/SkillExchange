import { apiClient } from './client';
import type { UserSummary } from '../types/user';

export interface ConnectionsResponse {
  followers: UserSummary[];
  following: UserSummary[];
  followerCount: number;
  followingCount: number;
}

export const connectionsApi = {
  async follow(userId: number): Promise<void> {
    return apiClient.post(`/users/${userId}/follow`);
  },

  async unfollow(userId: number): Promise<void> {
    return apiClient.delete(`/users/${userId}/follow`);
  },

  async getConnections(userId: number): Promise<ConnectionsResponse> {
    return apiClient.get<ConnectionsResponse>(`/users/${userId}/connections`);
  },
};
