import { useState } from "react";
import { MaterialIcon } from "../common/MaterialIcon";
import { reviewsApi } from "../../api/reviews";
import { useAuth } from "../../context/AuthContext";

interface LeaveReviewModalProps {
  isOpen: boolean;
  sessionId: number;
  sessionTitle: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export function LeaveReviewModal({
  isOpen,
  sessionId,
  sessionTitle,
  onClose,
  onSuccess,
}: LeaveReviewModalProps) {
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0) {
      setError("Please select a star rating.");
      return;
    }
    if (!user) {
      setError("You must be logged in to leave a review.");
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await reviewsApi.createReview(sessionId, {
        reviewerId: user.id,
        rating,
        comment: comment.trim() || undefined,
      });
      setSubmitted(true);
      onSuccess?.();
    } catch (err: any) {
      setError(err?.message || "Failed to submit review. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleClose() {
    setRating(0);
    setHovered(0);
    setComment("");
    setError(null);
    setSubmitted(false);
    onClose();
  }

  const displayRating = hovered || rating;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-headline-sm font-headline-sm text-on-surface">
              Leave a Review
            </h2>
            <p className="text-body-sm text-on-surface-variant mt-0.5 line-clamp-1">
              {sessionTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
            aria-label="Close modal"
          >
            <MaterialIcon icon="close" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center">
              <MaterialIcon
                icon="check_circle"
                className="text-[32px] text-secondary"
              />
            </div>
            <div>
              <p className="text-headline-sm font-headline-sm text-on-surface">
                Review Submitted!
              </p>
              <p className="text-body-md text-on-surface-variant mt-1">
                Thank you for your feedback.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-2.5 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary/90 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Star Rating */}
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-3">
                Rating <span className="text-error">*</span>
              </label>
              <div
                className="flex items-center gap-2"
                role="group"
                aria-label="Star rating"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHovered(star)}
                    onMouseLeave={() => setHovered(0)}
                    aria-label={`${star} star${star !== 1 ? "s" : ""}`}
                    className="transition-transform hover:scale-110"
                  >
                    <MaterialIcon
                      icon="star"
                      filled={star <= displayRating}
                      className={`text-[32px] transition-colors ${
                        star <= displayRating
                          ? "text-[#F59E0B]"
                          : "text-outline-variant"
                      }`}
                    />
                  </button>
                ))}
                {displayRating > 0 && (
                  <span className="ml-2 text-label-md font-label-md text-on-surface-variant">
                    {
                      ["", "Poor", "Fair", "Good", "Very Good", "Excellent"][
                        displayRating
                      ]
                    }
                  </span>
                )}
              </div>
            </div>

            {/* Comment */}
            <div>
              <label
                htmlFor="review-comment"
                className="block text-label-md font-label-md text-on-surface mb-2"
              >
                Comment{" "}
                <span className="text-on-surface-variant font-body-sm">
                  (optional)
                </span>
              </label>
              <textarea
                id="review-comment"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this mentor..."
                rows={4}
                maxLength={1000}
                className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none transition-colors"
              />
              <p className="text-body-sm text-on-surface-variant mt-1 text-right">
                {comment.length}/1000
              </p>
            </div>

            {error && (
              <div className="rounded-lg bg-error/10 border border-error/30 px-4 py-3 text-body-sm text-error">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-lg border border-outline-variant text-on-surface font-label-md hover:bg-surface-container-low transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting…" : "Submit Review"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
