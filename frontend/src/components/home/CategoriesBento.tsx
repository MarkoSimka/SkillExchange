import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import { BentoCategoryCard } from './BentoCategoryCard';
import type { BentoCategory } from '../../types';

interface CategoriesBentoProps {
  categories: BentoCategory[];
  onViewAll?: () => void;
}

export function CategoriesBento({ categories, onViewAll }: CategoriesBentoProps) {
  return (
    <section className="mb-32">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
            Explore Categories
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Find the perfect mentor for your next career move.
          </p>
        </div>
        <Link
          to="/mentors"
          onClick={onViewAll}
          className="hidden sm:flex items-center gap-1 text-primary font-label-md text-label-md hover:underline"
        >
          View All
          <MaterialIcon icon="arrow_right_alt" className="text-sm" />
        </Link>
      </div>

      <div className="bento-grid">
        {categories.map((category) => (
          <BentoCategoryCard key={category.title} category={category} />
        ))}
      </div>

      <Link
        to="/mentors"
        onClick={onViewAll}
        className="sm:hidden flex items-center justify-center gap-1 text-primary font-label-md text-label-md mt-6 w-full py-3 border border-outline-variant rounded-lg"
      >
        View All Categories
      </Link>
    </section>
  );
}