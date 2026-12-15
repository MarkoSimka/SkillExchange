import { apiClient } from './client';
import type { Mentor, MentorFilterParams } from '../types/mentor';
import type { PaginationMeta } from '../types/common';

export interface MentorsResponse {
  mentors: Mentor[];
  pagination: PaginationMeta;
}

export const mentorsApi = {
  async getMentors(params?: MentorFilterParams): Promise<MentorsResponse> {
    const raw = await apiClient.get<{ mentors: Mentor[]; pagination: PaginationMeta }>('/mentors', {
      q: params?.q,
      skills: params?.skills,
      level: params?.level,
      availability: params?.availability,
      sort: params?.sort,
      page: params?.page,
      limit: params?.limit,
    });

    return {
      mentors: raw?.mentors ?? [],
      pagination: raw?.pagination ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
    };
  },
};
