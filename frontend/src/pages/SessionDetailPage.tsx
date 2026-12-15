import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { sessionsApi } from "../api/sessions";
import { reviewsApi } from "../api/reviews";
import type { Session } from "../types/session";
import { TopNavBar } from "../components/layout/TopNavBar";
import { BottomNavBar } from "../components/layout/BottomNavBar";
import { MaterialIcon } from "../components/common/MaterialIcon";
import { LeaveReviewModal } from "../components/session/LeaveReviewModal";
import { useAuth } from "../context/AuthContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { BOTTOM_NAV_ITEMS, NAV_LINKS } from "../data/mockData";

export function SessionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  useDocumentTitle(
    session
      ? `${session.title} - Session Details`
      : "Session Details - SkillExchange",
  );

  const loadSession = async () => {
    if (!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await sessionsApi.getSession(Number(id));
      setSession(data);
      // If completed, check if current user already reviewed
      if (data.status === "completed") {
        const existing = await reviewsApi.getSessionReview(Number(id));
        setHasReviewed(existing !== null);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to load session details.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSession();
  }, [id]);

  const handleAction = async (
    action: "accept" | "decline" | "cancel" | "complete",
  ) => {
    if (!session) return;
    setIsProcessing(true);
    try {
      if (action === "accept") await sessionsApi.acceptSession(session.id);
      if (action === "decline") await sessionsApi.declineSession(session.id);
      if (action === "cancel") await sessionsApi.cancelSession(session.id);
      if (action === "complete") await sessionsApi.completeSession(session.id);
      await loadSession();
    } catch (err: any) {
      setError(err?.message || `Failed to ${action} session.`);
    } finally {
      setIsProcessing(false);
    }
  };

  const navAvatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? "U")}&background=random`;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-bright text-on-surface font-body-md flex flex-col">
        <TopNavBar
          brand="SkillExchange"
          links={NAV_LINKS}
          avatarUrl={navAvatarUrl}
          avatarAlt="Avatar"
          profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
        />
        <main className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12">
          <div className="h-64 animate-pulse rounded-2xl bg-surface-container-lowest border border-outline-variant" />
        </main>
        <BottomNavBar items={BOTTOM_NAV_ITEMS} />
      </div>
    );
  }

  if (error || !session) {
    return (
      <div className="min-h-screen bg-surface-bright text-on-surface font-body-md flex flex-col">
        <TopNavBar
          brand="SkillExchange"
          links={NAV_LINKS}
          avatarUrl={navAvatarUrl}
          avatarAlt="Avatar"
          profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
        />
        <main className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-12">
          <div className="rounded-xl border border-error/30 bg-error/10 p-8 text-center">
            <h2 className="text-headline-sm font-headline-sm text-error mb-2">
              Session Not Found
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              {error || "The requested session could not be retrieved."}
            </p>
            <Link
              to="/sessions"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary/90 transition-colors"
            >
              <MaterialIcon icon="arrow_back" />
              Back to Sessions
            </Link>
          </div>
        </main>
        <BottomNavBar items={BOTTOM_NAV_ITEMS} />
      </div>
    );
  }

  const isMentor = session.mentor?.id === user?.id;
  const isLearner = session.learner?.id === user?.id;
  const dateObj = new Date(session.scheduledAt);
  const formattedDate = dateObj.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = dateObj.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  const statusColors: Record<string, string> = {
    pending:
      "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/30 dark:text-amber-300",
    accepted:
      "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/30 dark:text-emerald-300",
    declined:
      "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-900/30 dark:text-rose-300",
    cancelled:
      "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/30 dark:text-gray-300",
    completed:
      "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/30 dark:text-blue-300",
    rescheduled:
      "bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/30 dark:text-purple-300",
  };

  return (
    <div className="min-h-screen bg-surface-bright text-on-surface font-body-md flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={navAvatarUrl}
        avatarAlt="Avatar"
        profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
      />

      <main className="flex-1 max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/sessions"
            className="inline-flex items-center gap-1.5 text-body-md text-on-surface-variant hover:text-primary transition-colors"
          >
            <MaterialIcon icon="arrow_back" className="text-[20px]" />
            Back to Sessions
          </Link>

          <span
            className={`px-3 py-1 rounded-full text-label-sm font-label-sm border uppercase tracking-wider ${
              statusColors[session.status] ||
              "bg-surface-container text-on-surface"
            }`}
          >
            {session.status}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Info */}
          <section className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-8 shadow-sm">
              <span className="inline-block px-3 py-1 rounded-lg bg-primary/10 text-primary font-label-sm mb-3">
                {session.skill?.name ?? "General Mentoring"}
              </span>
              <h1 className="text-headline-lg font-headline-lg text-on-surface mb-3">
                {session.title}
              </h1>

              {session.notes && (
                <div className="mt-4 pt-4 border-t border-outline-variant">
                  <h2 className="text-label-md font-label-md text-on-surface-variant mb-2 uppercase tracking-wide">
                    Session Notes & Objectives
                  </h2>
                  <p className="text-body-md text-on-surface leading-relaxed whitespace-pre-line">
                    {session.notes}
                  </p>
                </div>
              )}

              {session.meetingUrl && session.status === "accepted" && (
                <div className="mt-6 p-4 rounded-xl bg-secondary-container/30 border border-secondary/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <MaterialIcon
                      icon="video_call"
                      className="text-secondary text-[28px]"
                    />
                    <div>
                      <p className="font-label-md text-label-md text-on-surface">
                        Live Meeting Room
                      </p>
                      <p className="text-body-sm text-on-surface-variant">
                        Ready to join your 1-on-1 session
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/sessions/${session.id}/meeting`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-label-md hover:bg-secondary/90 transition-colors shadow-sm"
                  >
                    <MaterialIcon icon="video_call" className="text-[18px]" />
                    Join Video Call
                  </Link>
                </div>
              )}
            </div>

            {/* Action Bar */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-label-md font-label-md text-on-surface">
                  Manage Session
                </p>
                <p className="text-body-sm text-on-surface-variant">
                  {isMentor
                    ? "You are the mentor for this session."
                    : isLearner
                      ? "You requested this mentoring session."
                      : "Observer"}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {session.status === "pending" && isMentor && (
                  <>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => handleAction("accept")}
                      className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                      Accept Request
                    </button>
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => handleAction("decline")}
                      className="px-5 py-2.5 border border-error/40 text-error rounded-lg font-label-md hover:bg-error/10 transition-colors disabled:opacity-50"
                    >
                      Decline
                    </button>
                  </>
                )}

                {session.status === "accepted" && isMentor && (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleAction("complete")}
                    className="px-5 py-2.5 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                  >
                    Mark as Completed
                  </button>
                )}

                {(session.status === "pending" ||
                  session.status === "accepted") && (
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handleAction("cancel")}
                    className="px-4 py-2.5 border border-outline-variant text-on-surface rounded-lg font-label-md hover:bg-surface-container-low transition-colors disabled:opacity-50"
                  >
                    Cancel Session
                  </button>
                )}

                {session.status === "completed" && !hasReviewed && (
                  <button
                    type="button"
                    onClick={() => setShowReviewModal(true)}
                    className="px-5 py-2.5 bg-secondary text-on-secondary rounded-lg font-label-md hover:bg-secondary/90 transition-colors inline-flex items-center gap-2"
                  >
                    <MaterialIcon icon="star" className="text-[18px]" />
                    Leave a Review
                  </button>
                )}

                {session.status === "completed" && hasReviewed && (
                  <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container text-on-surface-variant font-label-md">
                    <MaterialIcon
                      icon="check_circle"
                      className="text-[18px] text-secondary"
                    />
                    Review Submitted
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Sidebar Info */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
              <h2 className="text-headline-sm font-headline-sm text-on-surface mb-4">
                Schedule
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-body-md text-on-surface">
                  <MaterialIcon
                    icon="calendar_today"
                    className="text-primary text-[22px]"
                  />
                  <span>{formattedDate}</span>
                </div>
                <div className="flex items-center gap-3 text-body-md text-on-surface">
                  <MaterialIcon
                    icon="schedule"
                    className="text-tertiary text-[22px]"
                  />
                  <span>
                    {formattedTime} ({session.duration} minutes)
                  </span>
                </div>
              </div>
            </div>

            {/* Mentor Card */}
            {session.mentor && (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
                <h2 className="text-label-md font-label-md uppercase tracking-wider text-on-surface-variant mb-3">
                  Mentor
                </h2>
                <div className="flex items-center gap-4">
                  <img
                    src={
                      session.mentor.avatarUrl ??
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(session.mentor.username)}&background=random`
                    }
                    alt={session.mentor.username}
                    className="w-14 h-14 rounded-full object-cover border-2 border-outline-variant"
                  />
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {session.mentor.username}
                    </h3>
                    <p className="text-body-sm text-on-surface-variant">
                      {session.mentor.title ?? "Mentor"}
                    </p>
                    <Link
                      to={`/profile/${session.mentor.username}`}
                      className="text-primary font-label-sm hover:underline mt-1 inline-block"
                    >
                      View Profile →
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Learner Card */}
            {session.learner && (
              <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
                <h2 className="text-label-md font-label-md uppercase tracking-wider text-on-surface-variant mb-3">
                  Learner
                </h2>
                <div className="flex items-center gap-4">
                  <img
                    src={
                      session.learner.avatarUrl ??
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(session.learner.username)}&background=random`
                    }
                    alt={session.learner.username}
                    className="w-14 h-14 rounded-full object-cover border-2 border-outline-variant"
                  />
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      {session.learner.username}
                    </h3>
                    <p className="text-body-sm text-on-surface-variant">
                      {session.learner.title ?? "Learner"}
                    </p>
                    <Link
                      to={`/profile/${session.learner.username}`}
                      className="text-primary font-label-sm hover:underline mt-1 inline-block"
                    >
                      View Profile →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />

      {session && showReviewModal && (
        <LeaveReviewModal
          isOpen={showReviewModal}
          sessionId={session.id}
          sessionTitle={session.title}
          onClose={() => setShowReviewModal(false)}
          onSuccess={() => {
            setShowReviewModal(false);
            setHasReviewed(true);
          }}
        />
      )}
    </div>
  );
}
export default SessionDetailPage;
