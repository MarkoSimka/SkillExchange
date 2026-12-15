import { useState } from "react";
import { TopNavBar } from "../components/layout/TopNavBar";
import { BottomNavBar } from "../components/layout/BottomNavBar";
import { SessionCard } from "../components/session/SessionCard";
import { SessionTabs } from "../components/session/SessionTabs";
import { RequestSessionModal } from "../components/session/RequestSessionModal";
import { LeaveReviewModal } from "../components/session/LeaveReviewModal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSessionsData } from "../hooks/useSessionsData";
import { useAuth } from "../context/AuthContext";
import type { SessionTabKey } from "../types";
import { BOTTOM_NAV_ITEMS, NAV_LINKS } from "../data/mockData";

export function SessionPage() {
  useDocumentTitle("Sessions - SkillExchange");

  const { user } = useAuth();
  const {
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
  } = useSessionsData();
  const [activeTab, setActiveTab] = useState<SessionTabKey>("upcoming");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reviewSession, setReviewSession] = useState<{
    id: number;
    title: string;
  } | null>(null);

  const sessionList =
    activeTab === "past" ? past : activeTab === "pending" ? pending : upcoming;

  const avatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? "U")}&background=random`;
  const avatarAlt = user ? `${user.username} avatar` : "Your avatar";

  return (
    <div className="min-h-screen bg-surface-bright text-on-surface font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={avatarUrl}
        avatarAlt={avatarAlt}
        search={{ placeholder: "Search sessions, mentors..." }}
        profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
      />

      <main className="mx-auto w-full max-w-container-max px-margin-mobile pb-24 pt-8 md:px-margin-desktop md:pb-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-label-md font-label-md uppercase tracking-[0.12em] text-primary">
              Learning schedule
            </p>
            <h1 className="text-display-lg font-display-lg text-on-surface">
              Your Sessions
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-label-md font-label-md text-on-primary transition-colors hover:bg-primary/90"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                data-icon="add"
              >
                add
              </span>
              Request a Session
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)]">
          <SessionTabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={(key) => setActiveTab(key as SessionTabKey)}
          />
        </div>

        {error && (
          <div className="mt-8 rounded-xl border border-error/30 bg-error/10 p-6 text-center text-body-md text-error">
            {error}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="lg:col-span-8">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-headline-sm font-headline-sm text-on-surface">
                {activeTab === "past"
                  ? "Past Sessions"
                  : activeTab === "pending"
                    ? "Pending Requests"
                    : "Upcoming Sessions"}
              </h2>
              <span className="text-body-sm font-body-sm text-on-surface-variant">
                {isLoading
                  ? "…"
                  : `${sessionList.length} ${sessionList.length === 1 ? "session" : "sessions"}`}
              </span>
            </div>

            <div className="space-y-4">
              {isLoading ? (
                [1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-36 animate-pulse rounded-xl border border-outline-variant bg-surface-container-lowest"
                  />
                ))
              ) : sessionList.length > 0 ? (
                sessionList.map((session) => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    onAccept={acceptSession}
                    onDecline={declineSession}
                    onCancel={cancelSession}
                    onComplete={completeSession}
                    onLeaveReview={(id) => {
                      const found = past.find((s) => Number(s.id) === id);
                      setReviewSession({
                        id,
                        title: found?.title ?? "Session",
                      });
                    }}
                  />
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest p-8 text-center">
                  <p className="text-headline-sm font-headline-sm text-on-surface">
                    No sessions in this view yet.
                  </p>
                  <p className="mt-2 text-body-md font-body-md text-on-surface-variant">
                    Check back soon for new mentor sessions and requests.
                  </p>
                </div>
              )}
            </div>
          </section>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)]">
              <h3 className="mb-4 text-headline-sm font-headline-sm text-on-surface">
                Session Insights
              </h3>

              <div className="space-y-4">
                <div className="rounded-xl bg-primary-container p-4">
                  <p className="text-label-sm font-label-sm text-on-primary-container/80">
                    This month
                  </p>
                  <p className="mt-2 text-display-md font-display-md text-on-primary-container">
                    {isLoading
                      ? "…"
                      : `${upcoming.length + pending.length} sessions`}
                  </p>
                </div>

                <div className="rounded-xl bg-surface-container p-4">
                  <p className="text-label-sm font-label-sm text-on-surface-variant">
                    Completed
                  </p>
                  <p className="mt-2 text-display-sm font-display-sm text-on-surface">
                    {isLoading ? "…" : past.length}
                  </p>
                </div>

                <div className="rounded-xl bg-secondary-container p-4">
                  <p className="text-label-sm font-label-sm text-on-secondary-container/80">
                    Pending review
                  </p>
                  <p className="mt-2 text-body-lg font-body-lg text-on-secondary-container">
                    {isLoading
                      ? "…"
                      : `${pending.length} request${pending.length !== 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <RequestSessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={createSession}
      />

      {reviewSession && (
        <LeaveReviewModal
          isOpen={true}
          sessionId={reviewSession.id}
          sessionTitle={reviewSession.title}
          onClose={() => setReviewSession(null)}
          onSuccess={() => setReviewSession(null)}
        />
      )}

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
      <div className="h-20 w-full md:hidden" />
    </div>
  );
}

export default SessionPage;
