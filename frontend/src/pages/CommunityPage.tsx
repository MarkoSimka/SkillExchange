import { CommunityComposer } from "../components/community/CommunityComposer";
import { CommunityPostCard } from "../components/community/CommunityPostCard";
import { CommunitySidebar } from "../components/community/CommunitySidebar";
import { BottomNavBar } from "../components/layout/BottomNavBar";
import { TopNavBar } from "../components/layout/TopNavBar";
import { BOTTOM_NAV_ITEMS, NAV_LINKS } from "../data/mockData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useCommunityData } from "../hooks/useCommunityData";
import { useAuth } from "../context/AuthContext";

export function CommunityPage() {
  useDocumentTitle("Community - SkillExchange");

  const { user } = useAuth();
  const {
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
  } = useCommunityData();

  const avatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? "U")}&background=random`;
  const avatarAlt = user ? `${user.username} avatar` : "Your avatar";

  async function handlePost(content: string) {
    try {
      await createPost({ content });
    } catch {
      // TODO: surface toast error
    }
  }

  return (
    <div className="min-h-screen bg-surface-bright font-body-md text-on-surface antialiased">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={avatarUrl}
        avatarAlt={avatarAlt}
        profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
      />
      <main className="mx-auto grid w-full max-w-container-max grid-cols-1 gap-gutter px-margin-mobile pb-24 pt-8 md:grid-cols-12 md:px-margin-desktop md:pb-8">
        <section className="flex flex-col gap-6 md:col-span-8">
          <CommunityComposer
            avatarUrl={avatarUrl}
            avatarAlt={avatarAlt}
            onPost={handlePost}
          />

          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-48 animate-pulse rounded-xl border border-outline-variant bg-surface-container-lowest"
                />
              ))}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-error/30 bg-error/10 p-6 text-center text-body-md text-error">
              {error}
            </div>
          )}

          {!isLoading && !error && posts.length === 0 && (
            <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest p-8 text-center">
              <p className="text-headline-sm font-headline-sm text-on-surface">
                No posts yet.
              </p>
              <p className="mt-2 text-body-md font-body-md text-on-surface-variant">
                Be the first to share something with the community!
              </p>
            </div>
          )}

          {!isLoading &&
            posts.map((post) => (
              <CommunityPostCard
                key={post.id}
                post={post}
                onLike={likePost}
                onUnlike={unlikePost}
              />
            ))}
        </section>

        <div className="md:col-span-4">
          <CommunitySidebar
            topics={topics}
            connections={connections}
            onFollow={followUser}
            onUnfollow={unfollowUser}
          />
        </div>
      </main>
      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
    </div>
  );
}

export default CommunityPage;
