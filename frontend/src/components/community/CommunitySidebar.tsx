import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { SuggestedConnection, TrendingTopic } from '../../types';

interface CommunitySidebarProps {
  topics: TrendingTopic[];
  connections: SuggestedConnection[];
  onFollow?: (userId: number) => void;
  onUnfollow?: (userId: number) => void;
}

export function CommunitySidebar({ topics, connections, onFollow, onUnfollow }: CommunitySidebarProps) {
  return (
    <aside className="flex flex-col gap-6">
      <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-headline-sm font-headline-sm text-on-surface">
          <MaterialIcon icon="trending_up" className="text-tertiary" /> Trending Topics
        </h2>
        <ul className="space-y-1">
          {topics.map((topic) => (
            <li key={topic.label}>
              <Link
                to={`/mentors?skills=${encodeURIComponent(topic.label)}`}
                className="group flex items-center justify-between rounded-lg p-2 transition-colors hover:bg-surface-container-low"
              >
                <span>
                  <span className="block text-label-md font-label-md text-on-surface transition-colors group-hover:text-primary">
                    {topic.label}
                  </span>
                  <span className="mt-0.5 block text-body-sm font-body-sm text-on-surface-variant">
                    {topic.postCount}
                  </span>
                </span>
                <MaterialIcon icon="arrow_forward" className="text-outline transition-colors group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 text-headline-sm font-headline-sm text-on-surface">
          <MaterialIcon icon="group_add" className="text-secondary" /> Suggested Connections
        </h2>
        <div className="space-y-4">
          {connections.map((connection) => {
            const profileLink = `/profile/${connection.slug || connection.name}`;
            return (
              <div key={connection.name} className="flex items-center gap-3">
                <Link to={profileLink}>
                  <img
                    src={connection.avatarUrl}
                    alt={connection.avatarAlt}
                    className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={profileLink} className="hover:underline">
                    <h3 className="truncate text-label-md font-label-md text-on-surface">{connection.name}</h3>
                  </Link>
                  <p className="truncate text-body-sm font-body-sm text-on-surface-variant">{connection.role}</p>
                </div>
                {connection.id && (
                  <button
                    type="button"
                    aria-label={`Connect with ${connection.name}`}
                    onClick={() => {
                      if (connection.isFollowing) {
                        onUnfollow?.(connection.id!);
                      } else {
                        onFollow?.(connection.id!);
                      }
                    }}
                    className={`rounded-full border p-1.5 transition-colors ${
                      connection.isFollowing
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-outline-variant text-on-surface-variant hover:border-primary-container hover:bg-primary-container hover:text-on-primary-container'
                    }`}
                  >
                    <MaterialIcon icon={connection.isFollowing ? 'check' : 'person_add'} className="text-[20px]" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
        <Link
          to="/mentors"
          className="mt-4 block text-center w-full rounded-lg border border-transparent py-2 text-label-md font-label-md text-primary transition-colors hover:border-outline-variant hover:bg-surface-container-low"
        >
          View all recommendations
        </Link>
      </section>
    </aside>
  );
}