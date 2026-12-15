import { Link, useLocation } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { NavLink } from '../../types';
import { AvatarMenu } from './AvatarMenu';
import { useAuth } from '../../context/AuthContext';

interface SearchConfig {
  placeholder: string;
  onSearch?: (query: string) => void;
}

interface TopNavBarProps {
  brand: string;
  links: NavLink[];
  avatarUrl: string;
  avatarAlt: string;
  /** Pass to render a search field in the header instead of the search icon button. */
  search?: SearchConfig;
  profileHref: string;
}

export function TopNavBar({ brand, links, avatarUrl, avatarAlt, search, profileHref }: TopNavBarProps) {
  const { pathname } = useLocation();
  const { user, isAuthenticated } = useAuth();

  const effectiveAvatarUrl = user?.avatarUrl || avatarUrl;
  const effectiveProfileHref = user ? `/profile/${user.slug || user.username}` : profileHref;

  return (
    <header className="hidden md:block bg-surface-container-lowest dark:bg-inverse-surface w-full top-0 sticky shadow-sm border-b border-outline-variant dark:border-outline z-50">
      <div className="flex justify-between items-center h-16 px-margin-desktop max-w-container-max mx-auto w-full transition-all duration-200 ease-in-out">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-headline-sm font-headline-sm font-bold text-primary dark:text-inverse-primary tracking-tight"
          >
            {brand}
          </Link>

          <nav className="flex gap-6 items-center h-full">
            {links.map((link) => {
              const isActive = link.href !== '#' && link.href === pathname;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={
                    isActive
                      ? 'text-primary dark:text-inverse-primary font-label-md text-label-md font-semibold border-b-2 border-primary dark:border-inverse-primary pb-1 h-full flex items-center'
                      : 'text-on-surface-variant dark:text-surface-variant font-label-md text-label-md hover:text-primary dark:hover:text-inverse-primary transition-colors h-full flex items-center'
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {search ? (
            <form
              role="search"
              className="relative hidden lg:block w-64"
              onSubmit={(event) => {
                event.preventDefault();
                const query = new FormData(event.currentTarget).get('q');
                search.onSearch?.(String(query ?? ''));
              }}
            >
              <MaterialIcon
                icon="search"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]"
              />
              <input
                name="q"
                type="text"
                placeholder={search.placeholder}
                className="w-full pl-10 pr-4 py-2 bg-surface rounded-full border border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-body-sm font-body-sm transition-all"
              />
            </form>
          ) : (
            <button
              type="button"
              aria-label="Search"
              className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-highest"
            >
              <MaterialIcon icon="search" />
            </button>
          )}
          <button
            type="button"
            aria-label="Notifications"
            className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-highest"
          >
            <MaterialIcon icon="notifications" />
          </button>
          <button
            type="button"
            aria-label="Messages"
            className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-highest"
          >
            <MaterialIcon icon="chat_bubble" />
          </button>
          
          {isAuthenticated ? (
            <AvatarMenu avatarUrl={effectiveAvatarUrl} avatarAlt={user?.username || avatarAlt} profileHref={effectiveProfileHref} />
          ) : (
            <Link
              to="/auth"
              className="h-9 px-4 inline-flex items-center justify-center bg-primary text-on-primary rounded-lg text-label-md font-label-md hover:bg-primary/90 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}