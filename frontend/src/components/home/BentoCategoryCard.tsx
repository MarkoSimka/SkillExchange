import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { BentoCategory } from '../../types';

interface BentoCategoryCardProps {
  category: BentoCategory;
}

const SIZE_CLASS: Record<BentoCategory['size'], string> = {
  default: '',
  wide: 'bento-wide',
  tall: 'bento-tall',
};

export function BentoCategoryCard({ category }: BentoCategoryCardProps) {
  const { title, description, icon, iconBg, iconText, hoverBorder, size, tags, items } = category;

  return (
    <Link
      to={`/mentors?skills=${encodeURIComponent(title)}`}
      className={`${SIZE_CLASS[size]} bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:shadow-lg ${hoverBorder} transition-all duration-300 group relative overflow-hidden flex flex-col justify-between cursor-pointer`}
    >
      {size === 'wide' && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
      )}
      <div className={size === 'tall' ? 'flex-1' : undefined}>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${iconBg} ${iconText}`}>
          <MaterialIcon icon={icon} filled />
        </div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">{title}</h3>
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">{description}</p>
      </div>

      {tags && (
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-surface-container rounded-full text-xs font-medium text-on-surface-variant border-l-2 border-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {items && (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3 p-2 bg-surface-container rounded-lg">
              <div className="w-8 h-8 bg-surface-container-highest rounded flex items-center justify-center text-tertiary">
                <MaterialIcon icon={item.icon} className="text-sm" />
              </div>
              <span className="font-body-sm text-body-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </Link>
  );
}