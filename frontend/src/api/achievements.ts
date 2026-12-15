import { apiClient } from './client';
import type { Achievement } from '../types/achievement';

export const achievementsApi = {
  async getUserAchievements(userId: number): Promise<Achievement[]> {
    return apiClient.get<Achievement[]>(`/users/${userId}/achievements`);
  },
};
