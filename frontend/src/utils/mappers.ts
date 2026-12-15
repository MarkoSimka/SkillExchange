/**
 * mappers.ts
 *
 * Adapter functions that convert API response shapes (from types/*)
 * into the UI-component-facing shapes (also from types/index.ts).
 * Keeps all type-bridging in one place so pages stay clean.
 */

import type { Session } from "../types/session";
import type { Mentor } from "../types/mentor";
import type { CommunityPost as ApiCommunityPost } from "../types/community";
import type { UserProfile, UserSkill as ApiUserSkill } from "../types";
import type { DashboardData } from "../types/dashboard";
import type { Project as ApiProject } from "../types/portfolio";
import type { Review as ApiReview } from "../types/review";
import type { Achievement as ApiAchievement } from "../types/achievement";
import type {
  SessionItem,
  MentorListItem,
  CommunityPost as UiCommunityPost,
  ProfileData,
  DashboardStat,
  DashboardSession,
  DashboardMentor,
  Skill as UiSkill,
  AvailabilityItem,
  TagAccent,
  Project as UiProject,
  Review as UiReview,
  Achievement as UiAchievement,
} from "../types";

// ---------------------------------------------------------------------------
// Session
// ---------------------------------------------------------------------------

/**
 * Convert an API Session into a SessionItem suitable for SessionCard.
 * `currentUserId` is used to determine the "other party" to display.
 */
export function sessionToSessionItem(
  session: Session,
  currentUserId?: number,
): SessionItem {
  const now = new Date();
  const scheduledAt = new Date(session.scheduledAt);
  const endTime = new Date(scheduledAt.getTime() + session.duration * 60_000);

  const isLive = now >= scheduledAt && now <= endTime;
  const isPast = now > endTime || session.status === "completed";

  // Determine the "other" participant relative to the logged-in user.
  const isMentor = session.mentor?.id === currentUserId;
  const other = isMentor ? session.learner : session.mentor;
  const otherRole = isMentor ? "Mentee" : "Mentor";

  const dateStr = scheduledAt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const timeStr = scheduledAt.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const endStr = endTime.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  let status: SessionItem["status"] = "upcoming";
  let statusLabel =
    scheduledAt.toDateString() === now.toDateString() ? "Today" : dateStr;
  let primaryActionLabel = "View Details";
  let primaryActionVariant: SessionItem["primaryActionVariant"] = "secondary";

  if (isLive && session.status === "accepted") {
    status = "live";
    statusLabel = "Live Now";
    primaryActionLabel = "Join Session";
    primaryActionVariant = "primary";
  } else if (isPast || session.status === "completed") {
    status = "completed";
    statusLabel = "Completed";
    primaryActionLabel = "Leave Review";
  } else if (session.status === "pending" || session.status === "rescheduled") {
    primaryActionLabel = "Reschedule";
  }

  return {
    id: String(session.id),
    title: session.title,
    personName: other?.username ?? "Unknown",
    personRole: otherRole,
    imageUrl:
      other?.avatarUrl ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(other?.username ?? "U")}&background=random`,
    imageAlt: `${other?.username ?? "User"} profile portrait`,
    status,
    statusLabel,
    timeLabel: `${timeStr} – ${endStr}`,
    dateLabel: dateStr,
    primaryActionLabel,
    primaryActionVariant,
    secondaryActionLabel: status !== "completed" ? "View Details" : undefined,
    accentClass: status === "live" ? "bg-secondary" : "bg-primary",
    dotClass: status === "live" ? "bg-secondary" : "bg-primary",
    rawStatus: session.status,
    canAccept: session.status === "pending" && isMentor,
    canDecline: session.status === "pending" && isMentor,
  };
}

// ---------------------------------------------------------------------------
// Mentor
// ---------------------------------------------------------------------------

const ACCENT_CLASSES = [
  "from-surface-container-highest to-primary-fixed-dim",
  "from-tertiary-fixed to-surface-container-highest",
  "from-surface-variant to-secondary-container",
];

export function mentorToMentorListItem(
  mentor: Mentor,
  index = 0,
): MentorListItem {
  const skills = mentor.teachSkills ?? [];
  const tags = skills.slice(0, 3).map((s) => ({
    label: s.skillName,
    tone: "border-l-2 border-secondary bg-primary/10 text-primary",
  }));

  return {
    id: mentor.id,
    slug: mentor.slug ?? mentor.username,
    name: mentor.username,
    title: mentor.title ?? "Mentor",
    rating: mentor.rating ?? 0,
    image:
      mentor.avatarUrl ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.username)}&background=random`,
    accent: ACCENT_CLASSES[index % ACCENT_CLASSES.length],
    tags,
    availability: "Available",
    dotClass: "bg-secondary",
  };
}

// ---------------------------------------------------------------------------
// Community
// ---------------------------------------------------------------------------

export function apiPostToUiPost(post: ApiCommunityPost): UiCommunityPost {
  const created = new Date(post.createdAt);
  const diffMs = Date.now() - created.getTime();
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);

  let timeAgo: string;
  if (diffHours < 1) {
    timeAgo = "Just now";
  } else if (diffHours < 24) {
    timeAgo = `${diffHours} hour${diffHours !== 1 ? "s" : ""} ago`;
  } else if (diffDays < 30) {
    timeAgo = `${diffDays} day${diffDays !== 1 ? "s" : ""} ago`;
  } else {
    timeAgo = created.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  }

  return {
    id: String(post.id),
    authorName: post.author.username,
    authorRole: post.author.title ?? "Member",
    authorAvatarUrl:
      post.author.avatarUrl ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author.username)}&background=random`,
    authorAvatarAlt: `${post.author.username} profile portrait`,
    timeAgo,
    content: post.content,
    imageUrl: post.imageUrl,
    imageAlt: post.imageUrl ? "Post image" : undefined,
    likes: post.likeCount,
    comments: post.commentCount,
    liked: post.liked ?? false,
  };
}

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

export function userProfileToProfileData(user: UserProfile): ProfileData {
  return {
    id: user.id,
    slug: user.slug ?? user.username,
    name: user.username,
    title: user.title ?? "Member",
    verified: user.isVerified ?? false,
    avatarUrl:
      user.avatarUrl ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=random`,
    avatarAlt: `${user.username} profile portrait`,
    bio: user.bio ?? "",
    stats: {
      location: user.location ?? "—",
      rating: (user as any).rating ?? 0,
      sessionCount: (user as any).sessionCount ?? 0,
      responseTime: "—",
    },
  };
}

export function userSkillsToUiSkills(skills: ApiUserSkill[]): UiSkill[] {
  return skills.map((s) => ({
    name: s.name ?? `Skill ${s.skillId}`,
    level: s.level as UiSkill["level"],
  }));
}

export function buildAvailabilityItems(user: UserProfile): AvailabilityItem[] {
  const defaults: AvailabilityItem[] = [
    { label: "Mentoring", status: "available" },
    { label: "Pair Programming", status: "available" },
    { label: "Portfolio Review", status: "available" },
  ];
  // If the user has no teaching skills they are not available for mentoring
  if (!user.teachingSkills || user.teachingSkills.length === 0) {
    defaults[0].status = "busy";
  }
  return defaults;
}

export function apiProjectToUiProject(
  project: ApiProject,
  index = 0,
): UiProject {
  const tags = (project.tags ?? []).map((t, idx) => ({
    label: t,
    emphasis: idx === 0,
  }));

  return {
    title: project.title,
    description: project.description ?? "",
    imageUrl:
      project.imageUrl ??
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    imageAlt: project.title,
    tags,
    size: index === 0 ? "large" : "small",
    openSource: project.openSource ?? false,
  };
}

export function apiReviewToUiReview(review: ApiReview): UiReview {
  const created = new Date(review.createdAt);
  const diffDays = Math.floor((Date.now() - created.getTime()) / 86_400_000);
  const timeAgo =
    diffDays < 1
      ? "Today"
      : diffDays < 30
        ? `${diffDays}d ago`
        : created.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
          });

  return {
    authorName: review.reviewer?.username ?? "Anonymous",
    avatarUrl: review.reviewer?.avatarUrl,
    initial: (review.reviewer?.username ?? "A").charAt(0).toUpperCase(),
    role: review.reviewer?.title ?? "Learner",
    timeAgo,
    rating: review.rating,
    comment: review.comment ?? "",
  };
}

const BADGE_COLORS = [
  "bg-primary-container text-on-primary-container",
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-container text-on-tertiary-container",
  "bg-surface-variant text-on-surface-variant",
];

export function apiAchievementToUiAchievement(
  achievement: ApiAchievement,
  index = 0,
): UiAchievement {
  return {
    icon: achievement.icon || "military_tech",
    label: achievement.title,
    badgeClassName: BADGE_COLORS[index % BADGE_COLORS.length],
  };
}

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

export function dashboardDataToStats(data: DashboardData): DashboardStat[] {
  return [
    {
      icon: "schedule",
      iconColor: "text-primary",
      badgeLabel: "Upcoming",
      badgeAccent: true,
      label: "Upcoming Sessions",
      value: String(data.stats.upcomingCount),
    },
    {
      icon: "check_circle",
      iconColor: "text-tertiary",
      badgeLabel: "All time",
      badgeAccent: false,
      label: "Completed Sessions",
      value: String(data.stats.totalCompletedSessions),
    },
    {
      icon: "star",
      iconColor: "text-secondary",
      badgeLabel: "Average",
      badgeAccent: false,
      label: "Rating",
      value:
        data.stats.averageRating > 0
          ? data.stats.averageRating.toFixed(1)
          : "—",
    },
  ];
}

export function dashboardSessionsToDashboardSessionItems(
  sessions: Session[],
  currentUserId?: number,
): DashboardSession[] {
  return sessions.slice(0, 5).map((session) => {
    const scheduledAt = new Date(session.scheduledAt);
    const now = new Date();
    const endTime = new Date(scheduledAt.getTime() + session.duration * 60_000);
    const isLive =
      now >= scheduledAt && now <= endTime && session.status === "accepted";

    const isMentor = session.mentor?.id === currentUserId;
    const other = isMentor ? session.learner : session.mentor;

    const timeStr = scheduledAt.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
    const endStr = endTime.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const timeLabel = days[scheduledAt.getDay()];
    const time = String(scheduledAt.getDate()).padStart(2, "0");

    return {
      id: String(session.id),
      timeLabel,
      time,
      title: session.title,
      subtitle: `with ${other?.username ?? "Unknown"} · ${timeStr} – ${endStr}`,
      live: isLive,
      actionLabel: isLive ? "Join Session" : "Prepare",
      actionVariant: isLive ? "primary" : "secondary",
    };
  });
}

export function dashboardMentorsToDashboardMentorItems(
  mentors: Mentor[],
): DashboardMentor[] {
  const ACCENT_MAP: TagAccent[] = ["secondary", "gold", "neutral"];

  return mentors.map((mentor) => ({
    slug: mentor.slug ?? mentor.username,
    name: mentor.username,
    role: mentor.title ?? "Mentor",
    avatarUrl:
      mentor.avatarUrl ??
      `https://ui-avatars.com/api/?name=${encodeURIComponent(mentor.username)}&background=random`,
    avatarAlt: `${mentor.username} profile portrait`,
    rating: mentor.rating ?? 0,
    sessionCount: mentor.sessionCount ?? 0,
    tags: (mentor.teachSkills ?? []).slice(0, 2).map((s, i) => ({
      label: s.skillName,
      accent: ACCENT_MAP[i % ACCENT_MAP.length],
    })),
  }));
}
