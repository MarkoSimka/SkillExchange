import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TopNavBar } from "../components/layout/TopNavBar";
import { BottomNavBar } from "../components/layout/BottomNavBar";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { AvailabilityCard } from "../components/profile/AvailabilityCard";
import { ExpertiseCard } from "../components/profile/ExpertiseCard";
import { AchievementsCard } from "../components/profile/AchievementsCard";
import { FeaturedProjectsSection } from "../components/projects/FeaturedProjectsSection";
import { RecentFeedbackSection } from "../components/reviews/RecentFeedbackSection";
import { RequestSessionModal } from "../components/session/RequestSessionModal";
import { EditProfileModal } from "../components/profile/EditProfileModal";
import { sessionsApi } from "../api/sessions";
import { BOTTOM_NAV_ITEMS, NAV_LINKS } from "../data/mockData";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useProfileData } from "../hooks/useProfileData";
import { useAuth } from "../context/AuthContext";
import { NotFoundPage } from "./NotFoundPage";

interface ProfilePageProps {
  /** URL slug from the route param, e.g. "alex-chen". */
  slug: string;
}

export function ProfilePage({ slug }: ProfilePageProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSessionModalOpen, setIsSessionModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editModalTab, setEditModalTab] = useState<"profile" | "skills">(
    "profile",
  );
  const {
    profile,
    availability,
    teachingSkills,
    learningSkills,
    projects,
    reviews,
    achievements,
    averageRating,
    isLoading,
    error,
  } = useProfileData(slug);

  // Detect if the viewer is looking at their own profile
  const isOwnProfile =
    !!user &&
    !!profile &&
    (user.slug === profile.slug || user.id === profile.id);

  useDocumentTitle(
    profile ? `${profile.name} - SkillExchange` : "Profile - SkillExchange",
  );

  const navAvatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? "U")}&background=random`;

  if (isLoading) {
    return (
      <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
        <TopNavBar
          brand="SkillExchange"
          links={NAV_LINKS}
          avatarUrl={navAvatarUrl}
          avatarAlt="Your avatar"
          profileHref="#"
        />
        <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
          <div className="h-48 animate-pulse rounded-2xl bg-surface-container-lowest" />
        </main>
        <BottomNavBar items={BOTTOM_NAV_ITEMS} />
      </div>
    );
  }

  if (error || !profile) {
    return <NotFoundPage />;
  }

  return (
    <div className="bg-surface text-on-surface font-body-md antialiased min-h-screen flex flex-col">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={navAvatarUrl}
        avatarAlt="Your avatar"
        profileHref={`/profile/${profile.slug}`}
      />

      <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
        <ProfileHeader
          profile={profile}
          isOwnProfile={isOwnProfile}
          onRequestSession={() => {
            if (!user) {
              navigate("/login");
              return;
            }
            setIsSessionModalOpen(true);
          }}
          onEditProfile={() => {
            setEditModalTab("profile");
            setIsEditModalOpen(true);
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-4 flex flex-col gap-6">
            <AvailabilityCard items={availability} />
            <ExpertiseCard
              teaching={teachingSkills}
              learning={learningSkills}
              isOwnProfile={isOwnProfile}
              onEditSkills={() => {
                setEditModalTab("skills");
                setIsEditModalOpen(true);
              }}
            />
            {achievements.length > 0 && (
              <AchievementsCard achievements={achievements} />
            )}
          </div>

          <div className="md:col-span-8 flex flex-col gap-6">
            {projects.length > 0 && (
              <FeaturedProjectsSection projects={projects} />
            )}
            <RecentFeedbackSection
              reviews={reviews}
              averageRating={averageRating}
            />
          </div>
        </div>
      </main>

      {profile && (
        <RequestSessionModal
          isOpen={isSessionModalOpen}
          onClose={() => setIsSessionModalOpen(false)}
          initialMentorId={profile.id}
          onSubmit={async (data) => {
            await sessionsApi.createSession(data);
            setIsSessionModalOpen(false);
            navigate("/sessions");
          }}
        />
      )}

      <EditProfileModal
        isOpen={isEditModalOpen}
        initialTab={editModalTab}
        onClose={() => setIsEditModalOpen(false)}
        onSuccess={() => setIsEditModalOpen(false)}
      />

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
    </div>
  );
}
