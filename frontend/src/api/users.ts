import { apiClient } from './client';
import type { UserProfile, UpdateProfileRequest } from '../types/user';

export const usersApi = {
  async getUsers(): Promise<UserProfile[]> {
    return apiClient.get<UserProfile[]>('/users');
  },

  async getUserBySlug(slug: string): Promise<UserProfile> {
    return apiClient.get<UserProfile>(`/users/${slug}`);
  },

  async updateProfile(data: UpdateProfileRequest): Promise<UserProfile> {
    return apiClient.patch<UserProfile>('/users/me', data);
  },
};
