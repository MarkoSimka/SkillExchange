import { Link, useLocation } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { SidebarNavItem } from '../../types';

interface SideNavBarProps {
  brand: string;
  avatarUrl: string;
  avatarAlt: string;
  roleLabel: string;
  levelLabel: string;
  links: SidebarNavItem[];
}

/** Fixed left sidebar nav for dashboard-style pages (desktop only; mobile uses MobileHeader + BottomNavBar). */
export function SideNavBar({ brand, avatarUrl, avatarAlt, roleLabel, levelLabel, links }: SideNavBarProps) {
  const { pathname } = useLocation();

  return (
    <aside className="hidden md:flex flex-col py-6 gap-2 bg-surface-container-low h-screen w-64 fixed left-0 top-0 z-40 border-r border-outline-variant">
      <div className="px-6 mb-8">
        <div className="text-headline-md font-headline-md text-primary mb-6">
            <Link to="/">{brand}</Link>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <img alt={avatarAlt} className="w-12 h-12 rounded-full object-cover" src={avatarUrl} />
          <div>
            <div className="font-label-md text-label-md text-on-surface">{roleLabel}</div>
            <div className="font-body-sm text-body-sm text-on-surface-variant">{levelLabel}</div>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-1">
        {links.map((link) => {
          const isActive = link.href !== '#' && link.href === pathname;
          return (
            <Link
              key={link.label}
              to={link.href}
              className={
                isActive
                  ? 'flex items-center gap-3 px-4 py-3 bg-primary-container text-on-primary-container rounded-lg mx-2 transition-transform hover:scale-[1.02] active:scale-95 duration-150'
                  : 'flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high mx-2 rounded-lg transition-transform hover:scale-[1.02] active:scale-95 duration-150'
              }
            >
              <MaterialIcon icon={link.icon} />
              <span className="font-label-md text-label-md">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-6 mt-auto">
        <button
          type="button"
          className="w-full bg-primary text-on-primary h-11 rounded-lg font-label-md text-label-md mb-4 hover:bg-primary-fixed-dim transition-colors"
        >
          Become a Mentor
        </button>
        <Link
          to="#"
          className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high mx-2 rounded-lg transition-transform hover:scale-[1.02] active:scale-95 duration-150"
        >
          <MaterialIcon icon="help_outline" />
          <span className="font-label-md text-label-md">Help Center</span>
        </Link>
      </div>
    </aside>
  );
}