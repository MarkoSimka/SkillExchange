import { Link, useLocation } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { BottomNavItem } from '../../types';

interface BottomNavBarProps {
  items: BottomNavItem[];
}

/**
 * Mobile bottom navigation bar, shared across pages. Hidden at the `md`
 * breakpoint and above in favor of TopNavBar.
 *
 * Like TopNavBar, the active tab is derived from the current route rather
 * than passed in — items whose `href` is "#" (no page built yet) never
 * highlight.
 */
export function BottomNavBar({ items }: BottomNavBarProps) {
  const { pathname } = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 w-full rounded-t-xl bg-surface-container dark:bg-inverse-surface shadow-lg border-t border-outline-variant z-50 flex justify-around items-center px-4 py-3 pb-safe">
      {items.map((item) => {
        const isActive = item.href !== '#' && item.href === pathname;
        return (
          <Link
            key={item.id}
            to={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? 'flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:bg-surface-container-highest transition-colors'
                : 'flex flex-col items-center justify-center text-on-surface-variant active:bg-surface-container-highest rounded-lg p-2 transition-colors'
            }
          >
            <MaterialIcon icon={item.icon} filled={isActive} className="mb-1" />
            <span className={`font-label-sm text-label-sm-mobile ${isActive ? 'font-semibold' : ''}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}