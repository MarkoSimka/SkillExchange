import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import { useAuth } from '../../context/AuthContext';

interface AvatarMenuProps {
  avatarUrl: string;
  avatarAlt: string;
  profileHref: string;
}

const MENU_ITEM_CLASS =
  'flex items-center gap-2 px-4 py-2 text-body-sm font-body-sm text-on-surface hover:bg-surface-container transition-colors';

export function AvatarMenu({ avatarUrl, avatarAlt, profileHref }: AvatarMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="relative ml-2" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="block w-9 h-9 rounded-full overflow-hidden border border-outline-variant"
      >
        <img alt={avatarAlt} className="w-full h-full object-cover" src={avatarUrl} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 bg-surface-container-lowest border border-outline-variant rounded-lg shadow-lg py-1 z-50"
        >
          <Link to={profileHref} role="menuitem" onClick={() => setOpen(false)} className={MENU_ITEM_CLASS}>
            <MaterialIcon icon="person" className="text-[18px]" />
            Profile
          </Link>
          
          <Link to="/dashboard" role="menuitem" onClick={() => setOpen(false)} className={MENU_ITEM_CLASS}>
            <MaterialIcon icon="admin_panel_settings" className="text-[18px]" />
            Admin Panel
          </Link>
          <div className="my-1 border-t border-outline-variant" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              logout();
              navigate('/auth');
            }}
            className={`w-full text-left ${MENU_ITEM_CLASS} text-error hover:bg-error-container/30`}
          >
            <MaterialIcon icon="logout" className="text-[18px]" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}