import { useState, useEffect } from 'react';
import { dashboardApi } from '../api/dashboard';
import type { DashboardData } from '../types/dashboard';
import type { DashboardStat, DashboardSession, DashboardMentor } from '../types';
import {
  dashboardDataToStats,
  dashboardMentorsToDashboardMentorItems,
  dashboardSessionsToDashboardSessionItems,
} from '../utils/mappers';
import { useAuth } from '../context/AuthContext';

interface DashboardState {
  data: DashboardData | null;
  stats: DashboardStat[];
  sessions: DashboardSession[];
  mentors: DashboardMentor[];
  isLoading: boolean;
  error: string | null;
}

export function useDashboardData(): DashboardState {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await dashboardApi.getDashboard();
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load dashboard.');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const stats = data ? dashboardDataToStats(data) : [];
  const sessions = data
    ? dashboardSessionsToDashboardSessionItems(
        [...(data.upcomingSessions ?? []), ...(data.pendingSessions ?? [])],
        user?.id,
      )
    : [];
  const mentors = data ? dashboardMentorsToDashboardMentorItems(data.recommendedMentors ?? []) : [];

  return { data, stats, sessions, mentors, isLoading, error };
}
