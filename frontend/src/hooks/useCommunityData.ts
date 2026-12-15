import { useState, useEffect, useCallback } from 'react';
import { communityApi } from '../api/community';
import { connectionsApi } from '../api/connections';
import { mentorsApi } from '../api/mentors';
import type { CommunityPost as UiCommunityPost, SuggestedConnection, TrendingTopic } from '../types';
import type { CreatePostRequest } from '../types/community';
import { apiPostToUiPost } from '../utils/mappers';

interface CommunityState {
  posts: UiCommunityPost[];
  connections: SuggestedConnection[];
  topics: TrendingTopic[];
  isLoading: boolean;
  error: string | null;
  likePost: (id: string) => Promise<void>;
  unlikePost: (id: string) => Promise<void>;
  createPost: (data: CreatePostRequest) => Promise<void>;
  followUser: (id: number) => Promise<void>;
  unfollowUser: (id: number) => Promise<void>;
}

export function useCommunityData(): CommunityState {
  const [posts, setPosts] = useState<UiCommunityPost[]>([]);
  const [connections, setConnections] = useState<SuggestedConnection[]>([]);
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const [postsRes, mentorsRes] = await Promise.all([
          communityApi.getPosts(),
          mentorsApi.getMentors({ limit: 5 }),
        ]);

        if (!cancelled) {
          setPosts(postsRes.map(apiPostToUiPost));

          // Derive connections from real mentors/users
          const suggested: SuggestedConnection[] = (mentorsRes.mentors ?? []).map((m) => ({
            id: m.id,
            slug: m.slug ?? m.username,
            name: m.username,
            role: m.title ?? 'Mentor',
            avatarUrl:
              m.avatarUrl ??
              `https://ui-avatars.com/api/?name=${encodeURIComponent(m.username)}&background=random`,
            avatarAlt: `${m.username} profile`,
            isFollowing: m.isFollowing ?? false,
          }));
          setConnections(suggested);

          // Generate dynamic trending topics from skills
          const allSkills = (mentorsRes.mentors ?? []).flatMap((m) => (m.teachSkills ?? []).map((s) => s.skillName));
          const uniqueSkills = Array.from(new Set(allSkills));
          setTopics(
            (uniqueSkills.length ? uniqueSkills : ['React & TypeScript', 'Python Architecture', 'UI/UX Systems']).map(
              (label) => ({
                label,
                postCount: '10+ posts',
              }),
            ),
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load posts.');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const likePost = useCallback(async (id: string) => {
    const numId = Number(id);
    // Optimistic update
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: true, likes: p.likes + 1 } : p,
      ),
    );
    try {
      const { likeCount } = await communityApi.likePost(numId);
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, likes: likeCount } : p)),
      );
    } catch {
      // Revert optimistic update on failure
      setPosts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, liked: false, likes: Math.max(0, p.likes - 1) } : p,
        ),
      );
    }
  }, []);

  const unlikePost = useCallback(async (id: string) => {
    const numId = Number(id);
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: false, likes: Math.max(0, p.likes - 1) } : p,
      ),
    );
    try {
      const { likeCount } = await communityApi.unlikePost(numId);
      setPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, likes: likeCount } : p)),
      );
    } catch {
      setPosts((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, liked: true, likes: p.likes + 1 } : p,
        ),
      );
    }
  }, []);

  const createPost = useCallback(async (data: CreatePostRequest) => {
    const newPost = await communityApi.createPost(data);
    setPosts((prev) => [apiPostToUiPost(newPost), ...prev]);
  }, []);

  const followUser = useCallback(async (id: number) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFollowing: true } : c)),
    );
    try {
      await connectionsApi.follow(id);
    } catch {
      setConnections((prev) =>
        prev.map((c) => (c.id === id ? { ...c, isFollowing: false } : c)),
      );
    }
  }, []);

  const unfollowUser = useCallback(async (id: number) => {
    setConnections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFollowing: false } : c)),
    );
    try {
      await connectionsApi.unfollow(id);
    } catch {
      setConnections((prev) =>
        prev.map((c) => (c.id === id ? { ...c, isFollowing: true } : c)),
      );
    }
  }, []);

  return {
    posts,
    connections,
    topics,
    isLoading,
    error,
    likePost,
    unlikePost,
    createPost,
    followUser,
    unfollowUser,
  };
}
