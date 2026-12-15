import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';

interface MobileHeaderProps {
  brand: string;
}

/** Simple mobile top bar (brand + notifications/messages) for dashboard-style pages. Desktop uses SideNavBar instead. */
export function MobileHeader({ brand }: MobileHeaderProps) {
  return (
    <header className="flex md:hidden w-full top-0 sticky bg-surface-container-lowest border-b border-outline-variant shadow-sm justify-between items-center h-16 px-margin-mobile z-40">
      <div className="text-headline-sm font-headline-sm font-bold text-primary">
        <Link to="/">{brand}</Link>
        </div>
      <div className="flex gap-4">
        <button type="button" aria-label="Notifications" className="text-primary">
          <MaterialIcon icon="notifications" />
        </button>
        <button type="button" aria-label="Messages" className="text-primary">
          <MaterialIcon icon="chat_bubble" />
        </button>
      </div>
    </header>
  );
}