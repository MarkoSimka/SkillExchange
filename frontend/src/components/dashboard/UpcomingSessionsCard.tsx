import { Link } from "react-router-dom";
import type { DashboardSession } from "../../types";

interface UpcomingSessionsCardProps {
  sessions: DashboardSession[];
  onViewCalendar?: () => void;
}

export function UpcomingSessionsCard({
  sessions,
  onViewCalendar,
}: UpcomingSessionsCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)] overflow-hidden">
      <div className="p-6 border-b border-outline-variant flex justify-between items-center">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">
          Upcoming Sessions
        </h2>
        <Link
          to="/sessions"
          onClick={onViewCalendar}
          className="text-primary font-label-md text-label-md hover:underline"
        >
          View All / Calendar
        </Link>
      </div>
      <div className="p-6 flex flex-col gap-4">
        {sessions.length === 0 ? (
          <p className="text-body-sm text-on-surface-variant text-center py-4">
            No upcoming sessions.
          </p>
        ) : (
          sessions.map((session) => (
            <SessionItem key={session.id} session={session} />
          ))
        )}
      </div>
    </div>
  );
}

function SessionItem({ session }: { session: DashboardSession }) {
  const { timeLabel, time, title, subtitle, live, actionLabel, actionVariant } =
    session;

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg bg-surface hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant">
      <div
        className={`flex-shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center ${
          live
            ? "bg-primary-container text-on-primary-container"
            : "bg-surface-container-high text-on-surface-variant"
        }`}
      >
        <span className="font-label-sm text-label-sm uppercase">
          {timeLabel}
        </span>
        <span className="font-headline-sm text-headline-sm">{time}</span>
      </div>
      <div className="flex-1 flex flex-col justify-center">
        {live && (
          <div className="flex items-center gap-2 mb-1">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
            </span>
            <span className="font-label-sm text-label-sm text-secondary">
              Starting Soon
            </span>
          </div>
        )}
        <h3 className="font-headline-sm text-headline-sm text-on-surface">
          {title}
        </h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {subtitle}
        </p>
      </div>
      <div className="flex items-center mt-4 sm:mt-0">
        <Link
          to={
            live && session.id
              ? `/sessions/${session.id}/meeting`
              : session.id
                ? `/sessions/${session.id}`
                : "/sessions"
          }
          className={
            actionVariant === "primary"
              ? "inline-flex items-center justify-center w-full sm:w-auto h-11 px-6 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-fixed-dim transition-colors shadow-sm"
              : "inline-flex items-center justify-center w-full sm:w-auto h-11 px-6 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors shadow-sm"
          }
        >
          {actionLabel}
        </Link>
      </div>
    </div>
  );
}
