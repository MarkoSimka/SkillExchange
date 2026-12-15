import { MaterialIcon } from '../common/MaterialIcon';
import { CategoryCard } from './CategoryCard';
import type { Category } from '../../types';

interface CategoriesSectionProps {
  title: string;
  categories: Category[];
  onViewAll?: () => void;
}

export function CategoriesSection({ title, categories, onViewAll }: CategoriesSectionProps) {
  return (
    <section className="mb-16">
      <div className="flex justify-between items-end mb-6">
        <h2 className="font-headline-md text-headline-md text-on-background">{title}</h2>
        <button
          type="button"
          onClick={onViewAll}
          className="text-primary font-label-md text-label-md hover:underline flex items-center gap-1"
        >
          View All
          <MaterialIcon icon="arrow_forward" className="text-[16px]" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((category) => (
          <CategoryCard key={category.title} category={category} />
        ))}
      </div>
    </section>
  );
}