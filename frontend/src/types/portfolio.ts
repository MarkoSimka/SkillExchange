import type { UserSummary } from './user';

export interface ProjectTag {
  label: string;
  emphasis?: boolean;
}

export interface Project {
  id: number;
  user?: UserSummary;
  title: string;
  description?: string;
  imageUrl?: string;
  openSource: boolean;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectRequest {
  title: string;
  description?: string;
  imageUrl?: string;
  openSource?: boolean;
  tags?: string[];
}
