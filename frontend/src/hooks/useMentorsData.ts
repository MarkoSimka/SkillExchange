import { useState, useEffect, useCallback } from "react";
import { mentorsApi } from "../api/mentors";
import type { MentorFilterParams } from "../types/mentor";
import type { MentorListItem } from "../types";
import type { PaginationMeta } from "../types/common";
import { mentorToMentorListItem } from "../utils/mappers";

interface MentorsState {
  mentors: MentorListItem[];
  pagination: PaginationMeta;
  isLoading: boolean;
  error: string | null;
  filters: MentorFilterParams;
  setFilters: (filters: Partial<MentorFilterParams>) => void;
}

const DEFAULT_PAGINATION: PaginationMeta = {
  page: 1,
  limit: 20,
  total: 0,
  totalPages: 0,
};

export function useMentorsData(
  initialFilters: MentorFilterParams = {},
): MentorsState {
  const [filters, setFiltersState] =
    useState<MentorFilterParams>(initialFilters);
  const [mentors, setMentors] = useState<MentorListItem[]>([]);
  const [pagination, setPagination] =
    useState<PaginationMeta>(DEFAULT_PAGINATION);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFiltersState((prev) => ({
      ...prev,
      q: initialFilters.q,
      skills: initialFilters.skills,
    }));
  }, [initialFilters.q, initialFilters.skills]);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await mentorsApi.getMentors(filters);
        if (!cancelled) {
          setMentors(
            (result.mentors ?? []).map((m, i) => mentorToMentorListItem(m, i)),
          );
          setPagination(result.pagination ?? DEFAULT_PAGINATION);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load mentors.",
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [filters]);

  const setFilters = useCallback((next: Partial<MentorFilterParams>) => {
    setFiltersState((prev) => ({ ...prev, ...next }));
  }, []);

  return { mentors, pagination, isLoading, error, filters, setFilters };
}
