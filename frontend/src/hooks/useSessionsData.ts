import { useState, useEffect } from "react";
import { sessionsApi } from "../api/sessions";
import type { Session } from "../types/session";
import type { SessionItem, SessionTabConfig } from "../types";
import { sessionToSessionItem } from "../utils/mappers";
import { useAuth } from "../context/AuthContext";

interface SessionsData {
  upcoming: SessionItem[];
  pending: SessionItem[];
  past: SessionItem[];
  tabs: SessionTabConfig[];
  isLoading: boolean;
  error: string | null;
  acceptSession: (id: number) => Promise<void>;
  declineSession: (id: number) => Promise<void>;
  cancelSession: (id: number) => Promise<void>;
  completeSession: (id: number) => Promise<void>;
  createSession: (
    data: Parameters<typeof sessionsApi.createSession>[0],
  ) => Promise<void>;
  reload: () => Promise<void>;
}

export function useSessionsData(): SessionsData {
  const { user } = useAuth();
  const [upcoming, setUpcoming] = useState<SessionItem[]>([]);
  const [pending, setPending] = useState<SessionItem[]>([]);
  const [past, setPast] = useState<SessionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setIsLoading(true);
    setError(null);
    try {
      const [allAccepted, allPending, allCompleted] = await Promise.all([
        sessionsApi.getSessions({ status: "accepted" }),
        sessionsApi.getSessions({ status: "pending" }),
        sessionsApi.getSessions({ status: "completed" }),
      ]);

      const toItem = (s: Session) => sessionToSessionItem(s, user?.id);
      setUpcoming(allAccepted.map(toItem));
      setPending(allPending.map(toItem));
      setPast(allCompleted.map(toItem));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sessions.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [user?.id]);

  const acceptSession = async (id: number) => {
    await sessionsApi.acceptSession(id);
    await load();
  };

  const declineSession = async (id: number) => {
    await sessionsApi.declineSession(id);
    await load();
  };

  const cancelSession = async (id: number) => {
    await sessionsApi.cancelSession(id);
    await load();
  };

  const completeSession = async (id: number) => {
    await sessionsApi.completeSession(id);
    await load();
  };

  const createSession = async (
    data: Parameters<typeof sessionsApi.createSession>[0],
  ) => {
    await sessionsApi.createSession(data);
    await load();
  };

  const tabs: SessionTabConfig[] = [
    { key: "upcoming", label: "Upcoming", count: upcoming.length || undefined },
    {
      key: "pending",
      label: "Pending Requests",
      count: pending.length || undefined,
    },
    { key: "past", label: "Past History" },
  ];

  return {
    upcoming,
    pending,
    past,
    tabs,
    isLoading,
    error,
    acceptSession,
    declineSession,
    cancelSession,
    completeSession,
    createSession,
    reload: load,
  };
}
