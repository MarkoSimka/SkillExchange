import { SideNavBar } from '../components/dashboard/SideNavBar';
import { MobileHeader } from '../components/dashboard/MobileHeader';
import { BottomNavBar } from '../components/layout/BottomNavBar';
import { StatCard } from '../components/dashboard/StatCard';
import { UpcomingSessionsCard } from '../components/dashboard/UpcomingSessionsCard';
import { RecommendedMentorsCard } from '../components/dashboard/RecommendedMentorsCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useDashboardData } from '../hooks/useDashboardData';
import { useAuth } from '../context/AuthContext';
import { BOTTOM_NAV_ITEMS, SIDEBAR_NAV_ITEMS } from '../data/mockData';

export function DashboardPage() {
  useDocumentTitle('Dashboard - SkillExchange');

  const { user } = useAuth();
  const { stats, sessions, mentors, isLoading } = useDashboardData();

  const firstName = (user?.username ?? 'there').split(' ')[0];
  const avatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? 'U')}&background=random`;

  return (
    <div className="bg-surface-bright text-on-surface font-body-md min-h-screen">
      <MobileHeader brand="SkillExchange" />

      <div className="flex">
        <SideNavBar
          brand="SkillExchange"
          avatarUrl={avatarUrl}
          avatarAlt={`${user?.username ?? 'User'} avatar`}
          roleLabel={user?.username ?? 'Loading…'}
          levelLabel={user?.title ?? 'Member'}
          links={SIDEBAR_NAV_ITEMS}
        />

        <main className="flex-1 w-full md:ml-64 p-margin-mobile md:p-margin-desktop mx-auto pb-24 md:pb-margin-desktop">
          <div className="mb-8">
            <h1 className="font-display-lg text-display-lg text-on-background mb-2">
              Welcome back, {firstName}.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Here is a summary of your learning journey and upcoming sessions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-8 flex flex-col gap-gutter">
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-32 animate-pulse rounded-xl border border-outline-variant bg-surface-container-lowest"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <StatCard key={stat.label} stat={stat} />
                  ))}
                </div>
              )}

              <UpcomingSessionsCard sessions={sessions} />
            </div>

            <div className="lg:col-span-4">
              <RecommendedMentorsCard mentors={mentors} />
            </div>
          </div>
        </main>
      </div>

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
    </div>
  );
}