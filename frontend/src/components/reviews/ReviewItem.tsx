import { StarRating } from '../common/StarRating';
import type { Review } from '../../types';

interface ReviewItemProps {
  review: Review;
  isLast?: boolean;
}

export function ReviewItem({ review, isLast = false }: ReviewItemProps) {
  const { authorName, avatarUrl, initial, role, timeAgo, rating, comment } = review;

  return (
    <div className={isLast ? 'pb-0' : 'border-b border-outline-variant pb-6'}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex items-center justify-center text-primary font-bold">
            {avatarUrl ? (
              <img alt={authorName} className="w-full h-full object-cover" src={avatarUrl} />
            ) : (
              initial
            )}
          </div>
          <div>
            <p className="font-label-md text-label-md text-on-surface">{authorName}</p>
            <p className="font-body-sm text-[12px] text-on-surface-variant">
              {role} • {timeAgo}
            </p>
          </div>
        </div>
        <StarRating rating={rating} />
      </div>
      <p className="font-body-md text-body-md text-on-surface ml-13">{comment}</p>
    </div>
  );
}
