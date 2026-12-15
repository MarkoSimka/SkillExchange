import { apiClient } from './client';
import type { Project, CreateProjectRequest } from '../types/portfolio';

export const portfolioApi = {
  async getUserProjects(userId: number): Promise<Project[]> {
    return apiClient.get<Project[]>(`/users/${userId}/projects`);
  },

  async getProject(id: number): Promise<Project> {
    return apiClient.get<Project>(`/projects/${id}`);
  },

  async createProject(data: CreateProjectRequest): Promise<Project> {
    return apiClient.post<Project>('/projects', data);
  },

  async updateProject(id: number, data: Partial<CreateProjectRequest>): Promise<Project> {
    return apiClient.patch<Project>(`/projects/${id}`, data);
  },

  async deleteProject(id: number): Promise<void> {
    return apiClient.delete(`/projects/${id}`);
  },
};
