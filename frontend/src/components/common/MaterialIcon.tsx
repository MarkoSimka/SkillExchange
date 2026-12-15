import type { IconName } from '../../types';

interface MaterialIconProps {
  icon: IconName;
  /** Renders the "filled" variant of the glyph (used for active/selected states). */
  filled?: boolean;
  className?: string;
}

/**
 * Thin wrapper around a Material Symbols glyph so call sites read as
 * `<MaterialIcon icon="search" />` instead of repeating the raw span markup
 * and `data-icon` / `data-weight` attributes everywhere.
 */
export function MaterialIcon({ icon, filled = false, className = '' }: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      data-icon={icon}
      data-weight={filled ? 'fill' : undefined}
      aria-hidden="true"
    >
      {icon}
    </span>
  );
}
