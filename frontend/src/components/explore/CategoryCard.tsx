import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { Category, CategoryColor } from '../../types';

interface CategoryCardProps {
  category: Category;
}

/** Icon, decorative glow, and hover-arrow classes per accent color. */
const COLOR_STYLES: Record<CategoryColor, { iconBg: string; iconText: string; glow: string; arrowHover: string }> = {
  primary: {
    iconBg: 'bg-primary-container',
    iconText: 'text-on-primary-container',
    glow: 'bg-primary-container/10 group-hover:bg-primary-container/20',
    arrowHover: 'group-hover:text-primary',
  },
  tertiary: {
    iconBg: 'bg-tertiary-container',
    iconText: 'text-on-tertiary-container',
    glow: 'bg-tertiary-container/10 group-hover:bg-tertiary-container/20',
    arrowHover: 'group-hover:text-tertiary',
  },
  secondary: {
    iconBg: 'bg-secondary-container',
    iconText: 'text-on-secondary-container',
    glow: 'bg-secondary-container/20 group-hover:bg-secondary-container/40',
    arrowHover: 'group-hover:text-secondary',
  },
};

export function CategoryCard({ category }: CategoryCardProps) {
  const { title, description, icon, mentorCount, color } = category;
  const styles = COLOR_STYLES[color];

  return (
    <Link
      to={`/mentors?skills=${encodeURIComponent(title)}`}
      className="group relative overflow-hidden rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-primary/30 shadow-sm hover:shadow-md transition-all duration-300 p-6 flex flex-col justify-between min-h-[200px] cursor-pointer"
    >
      <div className={`absolute -right-4 -top-4 w-32 h-32 rounded-full blur-2xl transition-all ${styles.glow}`} />
      <div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${styles.iconBg} ${styles.iconText}`}>
          <MaterialIcon icon={icon} filled />
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-background mb-1">{title}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant">{description}</p>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="text-label-sm font-label-sm bg-surface-container py-1 px-3 rounded-full text-on-surface">
          {mentorCount.toLocaleString()} Mentors
        </span>
        <MaterialIcon icon="arrow_outward" className={`text-outline transition-colors ${styles.arrowHover}`} />
      </div>
    </Link>
  );
}