import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { sessionsApi } from "../api/sessions";
import type { Session } from "../types/session";
import { useAuth } from "../context/AuthContext";
import { JitsiMeeting } from "../components/session/JitsiMeeting";
import { MaterialIcon } from "../components/common/MaterialIcon";

export function MeetingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [session, setSession] = useState<Session | null>(null);
  const [meetingRoom, setMeetingRoom] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Session ID not specified.");
      setIsLoading(false);
      return;
    }

    const sessionId = Number(id);
    if (Number.isNaN(sessionId)) {
      setError("Invalid session ID.");
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    sessionsApi
      .joinSession(sessionId)
      .then((res) => {
        if (!isMounted) return;
        setSession(res.session);
        // Fallback room name derivation if meetingRoom not explicitly in res
        const room =
          res.meetingRoom ||
          res.session.meetingRoom ||
          `skillexchange-session-${res.session.id}`;
        setMeetingRoom(room);
        setIsLoading(false);
      })
      .catch((err: any) => {
        if (!isMounted) return;
        setError(err?.message || "Unable to join session meeting.");
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleLeave = () => {
    if (id) {
      navigate(`/sessions/${id}`);
    } else {
      navigate("/sessions");
    }
  };

  const displayName = user?.username || "Participant";
  const displayEmail = user?.email || undefined;

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Meeting Header */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to={id ? `/sessions/${id}` : "/sessions"}
            className="p-2 -ml-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
            title="Back to Session Details"
          >
            <MaterialIcon icon="arrow_back" className="text-[20px]" />
          </Link>
          <div className="min-w-0">
            <h1 className="text-title-sm sm:text-title-md font-semibold text-on-surface truncate">
              {session?.title || "Session Meeting"}
            </h1>
            {session && (
              <p className="text-body-xs text-on-surface-variant truncate">
                {session.skill?.name ? `${session.skill.name} • ` : ""}
                Mentor: {session.mentor?.username ?? "Mentor"} | Learner:{" "}
                {session.learner?.username ?? "Learner"}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={handleLeave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-error/10 text-error hover:bg-error/20 border border-error/30 font-label-md text-label-md transition-colors"
          >
            <MaterialIcon icon="call_end" className="text-[18px]" />
            <span>Leave</span>
          </button>
        </div>
      </header>

      {/* Main meeting area */}
      <main className="flex-1 flex flex-col p-2 sm:p-4 h-[calc(100vh-65px)]">
        {isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <p className="text-body-md text-on-surface-variant">
              Connecting to session room...
            </p>
          </div>
        )}

        {error && !isLoading && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-error/10 text-error flex items-center justify-center mb-4">
              <MaterialIcon icon="error_outline" className="text-[28px]" />
            </div>
            <h2 className="text-title-md font-bold text-on-surface mb-2">
              Unable to Join Session
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">{error}</p>
            <Link
              to={id ? `/sessions/${id}` : "/sessions"}
              className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary/90 transition-colors"
            >
              Return to Session
            </Link>
          </div>
        )}

        {!isLoading && !error && meetingRoom && (
          <div className="flex-1 w-full h-full flex flex-col">
            <JitsiMeeting
              roomName={meetingRoom}
              displayName={displayName}
              email={displayEmail}
              onLeave={handleLeave}
              className="flex-1 w-full h-full"
            />
          </div>
        )}
      </main>
    </div>
  );
}
