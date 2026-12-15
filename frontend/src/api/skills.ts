import { apiClient } from './client';
import type { Skill, UserSkill, CreateUserSkillRequest, UpdateUserSkillRequest } from '../types/skill';

export const skillsApi = {
  async getSkills(): Promise<Skill[]> {
    return apiClient.get<Skill[]>('/skills');
  },

  async getUserSkills(userId?: number): Promise<UserSkill[]> {
    return apiClient.get<UserSkill[]>('/user-skills', userId ? { userId } : undefined);
  },

  async addUserSkill(data: CreateUserSkillRequest): Promise<UserSkill> {
    return apiClient.post<UserSkill>('/user-skills', data);
  },

  async updateUserSkill(id: number, data: UpdateUserSkillRequest): Promise<UserSkill> {
    return apiClient.patch<UserSkill>(`/user-skills/${id}`, data);
  },

  async deleteUserSkill(id: number): Promise<void> {
    return apiClient.delete(`/user-skills/${id}`);
  },
};
