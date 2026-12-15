export type { ApiResponse, PaginationMeta } from "./common";
export type {
  LoginRequest,
  RegisterRequest,
  AuthResponseData,
  AuthState,
} from "./auth";
export type { UserSummary, UserProfile, UpdateProfileRequest } from "./user";
export type {
  UserSkill,
  SkillIntent,
  CreateUserSkillRequest,
  UpdateUserSkillRequest,
} from "./skill";
export type {
  Mentor as ApiMentor,
  MentorSkill,
  MentorFilterParams,
} from "./mentor";
export type {
  Session as ApiSession,
  SessionStatus,
  CreateSessionRequest,
  SessionFilterParams,
} from "./session";
export type {
  Review as ApiReview,
  CreateReviewRequest,
  UserReviewsResponse,
} from "./review";
export type { Project as ApiProject, CreateProjectRequest } from "./portfolio";
export type { Achievement as ApiAchievement } from "./achievement";
export type {
  CommunityPost as ApiCommunityPost,
  PostComment,
  CreatePostRequest,
  CreateCommentRequest,
} from "./community";
export type { DashboardData, DashboardStats } from "./dashboard";
export type {
  AvailabilitySlot,
  CreateAvailabilitySlotRequest,
} from "./availability";

/** A single Material Symbols glyph name, e.g. "search" or "calendar_month". */
export type IconName = string;

export interface NavLink {
  label: string;
  href: string;
}

export interface BottomNavItem {
  id: string;
  icon: IconName;
  label: string;
  href: string;
}

export interface MentorTag {
  label: string;
  tone: string;
}

export interface MentorListItem {
  id?: number;
  slug?: string;
  name: string;
  title: string;
  rating: number;
  image: string;
  accent: string;
  tags: MentorTag[];
  availability: string;
  dotClass: string;
}

export type SessionTabKey = "upcoming" | "pending" | "past";

export interface SessionTabConfig {
  key: SessionTabKey;
  label: string;
  count?: number;
}

export interface SessionItem {
  id: string;
  title: string;
  personName: string;
  personRole: string;
  imageUrl: string;
  imageAlt: string;
  status: "live" | "upcoming" | "completed";
  statusLabel: string;
  timeLabel: string;
  dateLabel: string;
  primaryActionLabel: string;
  secondaryActionLabel?: string;
  primaryActionVariant?: "primary" | "secondary";
  accentClass?: string;
  dotClass?: string;
  rawStatus?: string;
  canAccept?: boolean;
  canDecline?: boolean;
}

export interface SidebarNavItem {
  icon: IconName;
  label: string;
  href: string;
}

export interface DashboardStat {
  icon: IconName;
  iconColor: string;
  badgeLabel: string;
  badgeAccent?: boolean;
  label: string;
  value: string;
}

export interface DashboardSession {
  id: string;
  timeLabel: string;
  time: string;
  title: string;
  subtitle: string;
  live: boolean;
  actionLabel: string;
  actionVariant: "primary" | "secondary";
}

export type TagAccent = "secondary" | "gold" | "neutral";

export interface DashboardMentor {
  slug?: string;
  name: string;
  role: string;
  avatarUrl: string;
  avatarAlt: string;
  rating: number;
  sessionCount: number;
  tags: { label: string; accent: TagAccent }[];
}

export interface ProfileStats {
  location: string;
  rating: number;
  sessionCount: number;
  responseTime: string;
}

export interface ProfileData {
  /** User database ID */
  id?: number;
  /** URL-safe identifier used for routing, e.g. "alex-chen" -> /profile/alex-chen */
  slug: string;
  name: string;
  title: string;
  verified: boolean;
  avatarUrl: string;
  avatarAlt: string;
  bio: string;
  stats: ProfileStats;
}

export type AvailabilityStatus = "available" | "busy";

export interface AvailabilityItem {
  label: string;
  status: AvailabilityStatus;
}

export type SkillLevel = "Expert" | "Advanced" | "Beginner";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface Achievement {
  icon: IconName;
  label: string;
  /** Tailwind background + text color classes for the badge circle. */
  badgeClassName: string;
}

export interface ProjectTag {
  label: string;
  emphasis?: boolean;
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  tags: ProjectTag[];
  /** Large projects span the full row and show a "View Case Study" link. */
  size: "large" | "small";
  openSource?: boolean;
}

export interface Review {
  authorName: string;
  /** Either a photo URL, or omit and provide `initial` to show a lettered avatar. */
  avatarUrl?: string;
  initial?: string;
  role: string;
  timeAgo: string;
  /** Rating out of 5; supports halves (e.g. 4.5) for the half-star icon. */
  rating: number;
  comment: string;
}

export type CategoryColor = "primary" | "tertiary" | "secondary";

export interface Category {
  title: string;
  description: string;
  icon: IconName;
  mentorCount: number;
  color: CategoryColor;
}

export interface BentoCategory {
  title: string;
  description: string;
  icon: IconName;
  iconBg: string;
  iconText: string;
  hoverBorder: string;
  size: "default" | "wide" | "tall";
  tags?: string[];
  items?: { icon: IconName; label: string }[];
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  authorAvatarUrl: string;
  authorAvatarAlt: string;
  timeAgo: string;
  content: string;
  tags?: string[];
  imageUrl?: string;
  imageAlt?: string;
  likes: number;
  comments: number;
  liked?: boolean;
}

export interface TrendingTopic {
  label: string;
  postCount: string;
}

export interface SuggestedConnection {
  id?: number;
  slug?: string;
  name: string;
  role: string;
  avatarUrl: string;
  avatarAlt: string;
  isFollowing?: boolean;
}
