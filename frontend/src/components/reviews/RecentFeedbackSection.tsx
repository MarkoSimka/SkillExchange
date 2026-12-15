import { MaterialIcon } from '../common/MaterialIcon';
import { ReviewItem } from './ReviewItem';
import type { Review } from '../../types';

interface RecentFeedbackSectionProps {
  reviews: Review[];
  averageRating: number;
}

export function RecentFeedbackSection({ reviews, averageRating }: RecentFeedbackSectionProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">Recent Feedback</h3>
        <div className="flex items-center gap-1 text-on-surface-variant">
          <MaterialIcon icon="star" filled className="text-secondary" />
          <span className="font-label-md text-label-md">{averageRating.toFixed(1)} Average</span>
        </div>
      </div>
      <div className="space-y-6">
        {reviews.map((review, index) => (
          <ReviewItem key={review.authorName} review={review} isLast={index === reviews.length - 1} />
        ))}
      </div>
    </div>
  );
}
