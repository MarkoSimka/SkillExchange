import { useState, useEffect } from "react";
import { usersApi } from "../api/users";
import { portfolioApi } from "../api/portfolio";
import { reviewsApi } from "../api/reviews";
import { achievementsApi } from "../api/achievements";
import type {
  ProfileData,
  AvailabilityItem,
  Skill as UiSkill,
  Project as UiProject,
  Review as UiReview,
  Achievement as UiAchievement,
} from "../types";
import {
  userProfileToProfileData,
  userSkillsToUiSkills,
  buildAvailabilityItems,
  apiProjectToUiProject,
  apiReviewToUiReview,
  apiAchievementToUiAchievement,
} from "../utils/mappers";

interface ProfileState {
  profile: ProfileData | null;
  availability: AvailabilityItem[];
  teachingSkills: UiSkill[];
  learningSkills: UiSkill[];
  projects: UiProject[];
  reviews: UiReview[];
  achievements: UiAchievement[];
  averageRating: number;
  isLoading: boolean;
  error: string | null;
}

export function useProfileData(slug: string): ProfileState {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [availability, setAvailability] = useState<AvailabilityItem[]>([]);
  const [teachingSkills, setTeachingSkills] = useState<UiSkill[]>([]);
  const [learningSkills, setLearningSkills] = useState<UiSkill[]>([]);
  const [projects, setProjects] = useState<UiProject[]>([]);
  const [reviews, setReviews] = useState<UiReview[]>([]);
  const [achievements, setAchievements] = useState<UiAchievement[]>([]);
  const [averageRating, setAverageRating] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const user = await usersApi.getUserBySlug(slug);
        if (cancelled) return;

        setProfile(userProfileToProfileData(user));
        setAvailability(buildAvailabilityItems(user));
        setTeachingSkills(userSkillsToUiSkills(user.teachingSkills ?? []));
        setLearningSkills(userSkillsToUiSkills(user.learningSkills ?? []));

        // Concurrently fetch sub-resources using user.id
        const [userProjects, reviewsResp, userAchievements] =
          await Promise.allSettled([
            portfolioApi.getUserProjects(user.id),
            reviewsApi.getUserReviews(user.id),
            achievementsApi.getUserAchievements(user.id),
          ]);

        if (cancelled) return;

        if (userProjects.status === "fulfilled") {
          setProjects(
            userProjects.value.map((p, i) => apiProjectToUiProject(p, i)),
          );
        }
        if (reviewsResp.status === "fulfilled") {
          setReviews(reviewsResp.value.reviews.map(apiReviewToUiReview));
          setAverageRating(reviewsResp.value.averageRating ?? 0);
        }
        if (userAchievements.status === "fulfilled") {
          setAchievements(
            userAchievements.value.map((a, i) =>
              apiAchievementToUiAchievement(a, i),
            ),
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Profile not found.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return {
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
  };
}
