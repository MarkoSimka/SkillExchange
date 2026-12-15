import { useState, useCallback } from "react";
import { MaterialIcon } from "../common/MaterialIcon";
import { communityApi } from "../../api/community";
import { useAuth } from "../../context/AuthContext";
import type { PostComment } from "../../types/community";
import type { CommunityPost as UiCommunityPost } from "../../types";

interface CommunityPostCardProps {
  post: UiCommunityPost;
  onLike?: (id: string) => void;
  onUnlike?: (id: string) => void;
}

export function CommunityPostCard({
  post,
  onLike,
  onUnlike,
}: CommunityPostCardProps) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<PostComment[]>([]);
  const [commentsLoaded, setCommentsLoaded] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  function handleLikeClick() {
    if (post.liked) {
      onUnlike?.(post.id);
    } else {
      onLike?.(post.id);
    }
  }

  const loadComments = useCallback(async () => {
    if (commentsLoaded) return;
    setLoadingComments(true);
    try {
      const data = await communityApi.getComments(Number(post.id));
      setComments(data);
      setCommentsLoaded(true);
    } catch {
      // silently fail
    } finally {
      setLoadingComments(false);
    }
  }, [post.id, commentsLoaded]);

  async function handleToggleComments() {
    const next = !showComments;
    setShowComments(next);
    if (next && !commentsLoaded) {
      await loadComments();
    }
  }

  async function handlePostComment(e: React.FormEvent) {
    e.preventDefault();
    const text = newComment.trim();
    if (!text || !user) return;
    setIsPosting(true);
    try {
      const created = await communityApi.createComment(Number(post.id), {
        content: text,
      });
      setComments((prev) => [...prev, created]);
      setNewComment("");
    } catch {
      // silently fail
    } finally {
      setIsPosting(false);
    }
  }

  return (
    <article className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)]">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={post.authorAvatarUrl}
            alt={post.authorAvatarAlt}
            className="h-12 w-12 flex-shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h2 className="truncate text-label-md font-label-md text-on-surface">
              {post.authorName}
            </h2>
            <p className="truncate text-body-sm font-body-sm text-on-surface-variant">
              {post.authorRole}
            </p>
            <p className="mt-0.5 text-label-sm font-label-sm text-outline">
              {post.timeAgo}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label={`More actions for ${post.authorName}'s post`}
          className="rounded-full p-1 text-outline transition-colors hover:bg-surface-container hover:text-on-surface"
        >
          <MaterialIcon icon="more_horiz" />
        </button>
      </header>

      <p className="whitespace-pre-line text-body-md font-body-md text-on-surface">
        {post.content}
      </p>
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.imageAlt}
          className="mt-4 h-64 w-full rounded-lg border border-outline-variant object-cover"
        />
      )}
      {post.tags && (
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-label-sm font-label-sm text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <footer className="mt-4 flex items-center gap-5 border-t border-outline-variant pt-4">
        <button
          type="button"
          onClick={handleLikeClick}
          className={`inline-flex items-center gap-2 text-label-md font-label-md transition-colors ${post.liked ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}
        >
          <MaterialIcon icon="thumb_up" filled={post.liked} /> {post.likes}
        </button>
        <button
          type="button"
          onClick={handleToggleComments}
          className={`inline-flex items-center gap-2 text-label-md font-label-md transition-colors ${showComments ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}
        >
          <MaterialIcon icon="chat_bubble_outline" /> {post.comments}
        </button>
        <button
          type="button"
          aria-label="Share post"
          className="ml-auto text-on-surface-variant transition-colors hover:text-primary"
        >
          <MaterialIcon icon="share" />
        </button>
      </footer>

      {/* Comments section */}
      {showComments && (
        <div className="mt-4 border-t border-outline-variant pt-4 flex flex-col gap-3">
          {loadingComments ? (
            <div className="space-y-2">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-10 animate-pulse rounded-lg bg-surface-container"
                />
              ))}
            </div>
          ) : comments.length === 0 ? (
            <p className="text-body-sm text-on-surface-variant italic">
              No comments yet. Be the first!
            </p>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-3 items-start">
                <img
                  src={
                    comment.author?.avatarUrl ??
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.author?.username ?? "U")}&background=random`
                  }
                  alt={comment.author?.username}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-outline-variant"
                />
                <div className="rounded-xl bg-surface-container px-3 py-2 flex-1">
                  <p className="text-label-sm font-label-sm text-on-surface mb-0.5">
                    {comment.author?.username ?? "Anonymous"}
                  </p>
                  <p className="text-body-sm text-on-surface">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))
          )}

          {user && (
            <form
              onSubmit={handlePostComment}
              className="flex gap-2 items-center mt-1"
            >
              <img
                src={
                  user.avatarUrl ??
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=random`
                }
                alt={user.username}
                className="w-8 h-8 rounded-full object-cover flex-shrink-0 border border-outline-variant"
              />
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment…"
                className="flex-1 rounded-full border border-outline-variant bg-surface px-4 py-2 text-body-sm text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
              />
              <button
                type="submit"
                disabled={!newComment.trim() || isPosting}
                className="p-2 rounded-full bg-primary text-on-primary disabled:opacity-40 hover:bg-primary/90 transition-colors"
                aria-label="Post comment"
              >
                <MaterialIcon icon="send" className="text-[18px]" />
              </button>
            </form>
          )}
        </div>
      )}
    </article>
  );
}
