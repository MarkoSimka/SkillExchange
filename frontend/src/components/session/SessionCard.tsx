import { Link } from "react-router-dom";
import { MaterialIcon } from "../common/MaterialIcon";
import type { SessionItem } from "../../types";

interface SessionCardProps {
  session: SessionItem;
  onAccept?: (id: number) => void;
  onDecline?: (id: number) => void;
  onCancel?: (id: number) => void;
  onComplete?: (id: number) => void;
  onJoin?: (id: number) => void;
  onLeaveReview?: (id: number) => void;
}

export function SessionCard({
  session,
  onAccept,
  onDecline,
  onCancel,
  onComplete,
  onJoin,
  onLeaveReview,
}: SessionCardProps) {
  const isLive = session.status === "live";
  const numId = Number(session.id);

  return (
    <article className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)] overflow-hidden transition-all hover:border-primary/30 hover:shadow-lg">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4 sm:min-w-[240px]">
          <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-outline-variant bg-surface-container">
            <img
              src={session.imageUrl}
              alt={session.imageAlt}
              className="h-full w-full object-cover"
            />
            {isLive && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary shadow-sm ring-2 ring-surface-container-lowest">
                <span className="h-2 w-2 rounded-full bg-white" />
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="mb-2 flex items-center gap-2">
              <span
                className={`inline-flex h-2.5 w-2.5 rounded-full ${session.dotClass ?? "bg-primary"}`}
              />
              <span className="text-label-sm font-label-sm text-on-surface-variant">
                {session.statusLabel}
              </span>
            </div>
            <Link
              to={`/sessions/${session.id}`}
              className="truncate block text-headline-sm font-headline-sm text-on-surface hover:text-primary transition-colors"
            >
              {session.title}
            </Link>
            <p className="mt-1 text-body-sm font-body-sm text-on-surface-variant">
              with {session.personName} · {session.personRole}
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 text-body-sm font-body-sm text-on-surface-variant">
            <div className="flex items-center gap-2">
              <MaterialIcon
                icon="schedule"
                className="text-[18px] text-primary"
              />
              <span>{session.timeLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MaterialIcon
                icon="calendar_month"
                className="text-[18px] text-tertiary"
              />
              <span>{session.dateLabel}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/sessions/${session.id}`}
              className="h-11 inline-flex items-center justify-center rounded-lg border border-outline-variant bg-surface px-4 text-label-md font-label-md text-on-surface transition-colors hover:bg-surface-container-low"
            >
              Details
            </Link>

            {session.canAccept && onAccept && (
              <button
                type="button"
                onClick={() => onAccept(numId)}
                className="h-11 rounded-lg bg-primary px-5 text-label-md font-label-md text-on-primary transition-colors hover:bg-primary/90"
              >
                Accept
              </button>
            )}

            {session.canDecline && onDecline && (
              <button
                type="button"
                onClick={() => onDecline(numId)}
                className="h-11 rounded-lg border border-error/40 text-error px-4 text-label-md font-label-md transition-colors hover:bg-error/10"
              >
                Decline
              </button>
            )}

            {!session.canAccept && isLive && (
              <Link
                to={`/sessions/${session.id}/meeting`}
                onClick={() => onJoin?.(numId)}
                className="h-11 inline-flex items-center justify-center rounded-lg bg-secondary px-5 text-label-md font-label-md text-on-secondary transition-colors hover:bg-secondary/90"
              >
                Join Session
              </Link>
            )}

            {!session.canAccept &&
              session.status === "upcoming" &&
              onCancel && (
                <button
                  type="button"
                  onClick={() => onCancel(numId)}
                  className="h-11 rounded-lg border border-outline-variant bg-surface px-4 text-label-md font-label-md text-on-surface transition-colors hover:bg-surface-container-low"
                >
                  Cancel
                </button>
              )}

            {!session.canAccept &&
              session.status === "upcoming" &&
              onComplete && (
                <button
                  type="button"
                  onClick={() => onComplete(numId)}
                  className="h-11 rounded-lg bg-primary px-4 text-label-md font-label-md text-on-primary transition-colors hover:bg-primary/90"
                >
                  Mark Complete
                </button>
              )}

            {session.status === "completed" && onLeaveReview && (
              <button
                type="button"
                onClick={() => onLeaveReview(numId)}
                className="h-11 inline-flex items-center gap-1.5 rounded-lg bg-secondary text-on-secondary px-4 text-label-md font-label-md transition-colors hover:bg-secondary/90"
              >
                <span className="material-symbols-outlined text-[18px]">
                  star
                </span>
                Leave Review
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
