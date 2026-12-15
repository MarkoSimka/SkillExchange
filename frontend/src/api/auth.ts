import { apiClient, setAuthToken } from './client';
import type { LoginRequest, RegisterRequest } from '../types/auth';
import type { UserProfile } from '../types/user';

export interface LoginResult {
  token: string;
  user: UserProfile;
}

export const authApi = {
  async login(credentials: LoginRequest): Promise<LoginResult> {
    const data = await apiClient.post<{ token: string; user: UserProfile }>('/auth/login', credentials);
    setAuthToken(data.token);
    return data;
  },

  async register(data: RegisterRequest): Promise<UserProfile> {
    return apiClient.post<UserProfile>('/auth/register', data);
  },

  async getCurrentUser(): Promise<UserProfile> {
    return apiClient.get<UserProfile>('/users/me');
  },

  logout(): void {
    setAuthToken(null);
  },
};
