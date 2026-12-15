import { MaterialIcon } from './MaterialIcon';

interface StarRatingProps {
  /** Rating out of 5. Supports halves, e.g. 4.5. */
  rating: number;
  /** Tailwind size class for each star, e.g. "text-[16px]". */
  sizeClassName?: string;
  max?: number;
}

/** Renders `max` stars (default 5), filling whole and half stars based on `rating`. */
export function StarRating({ rating, sizeClassName = 'text-[16px]', max = 5 }: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, index) => {
    const position = index + 1;
    if (rating >= position) return 'full';
    if (rating >= position - 0.5) return 'half';
    return 'empty';
  });

  return (
    <div className="flex text-secondary" role="img" aria-label={`${rating} out of ${max} stars`}>
      {stars.map((kind, index) => (
        <MaterialIcon
          key={index}
          icon={kind === 'half' ? 'star_half' : 'star'}
          filled={kind === 'full'}
          className={sizeClassName}
        />
      ))}
    </div>
  );
}
