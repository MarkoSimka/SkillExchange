import type {
  Achievement,
  AvailabilityItem,
  BottomNavItem,
  Category,
  DashboardMentor,
  DashboardSession,
  DashboardStat,
  MentorListItem,
  NavLink,
  Project,
  ProfileData,
  Review,
  SessionItem,
  SessionTabConfig,
  SidebarNavItem,
  Skill,
  BentoCategory,
  CommunityPost,
  SuggestedConnection,
  TrendingTopic,
} from "../types";

export const NAV_LINKS: NavLink[] = [
  { label: "Explore", href: "/explore" },
  { label: "Mentors", href: "/mentors" },
  { label: "Sessions", href: "/sessions" },
  { label: "Community", href: "/community" },
];

export const NAV_AVATAR = {
  url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJfzvm5fPCaTSeFHt-XtLwT2YZAmrvEtX_n_U66PH_UkU-bQfZvFrzxIHXvK_kgq8sdd92hDm74OSRcBrPlRl3S7RNmL7xRQ1EMp-AhPPcX_GnkMCVJ64Nzsg0NXHYsgvDQE9x3eZ9mx2nxvHFTV8tL8mzoIG-kGseWnVOp_kGAm497njNr0CquRqXRb_gNtNrEkX-bopV8E25H6QOt-LvV25WOCsA71lBoqDdmIE64IffbmRuz_IdjA",
  alt: "A professional headshot of a young woman with a warm smile, well-lit in a modern office environment, wearing a smart casual blue blazer. Light mode UI aesthetic.",
};

export const PROFILE: ProfileData = {
  slug: "alex-chen",
  name: "Alex Chen",
  title: "Senior UX Engineer @ TechFlow",
  verified: true,
  avatarUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwl4QZGS4hPoGX_8TnhIswOaX8FP5Ifv_bm6lu8MxbknC--lqrlXDxaC6RGRilcEY9kRrHXTfQy98ldtzOkg2xYKCrdhP_kgxoR-6Ni5HYydTWtDwZag3SdsYi2BRxNic575y4JY-WEoSm5u9CbwLQGdxChpmFCwtbAjEhkl86JE_-Ta6hoM2CV3zvwpWTivlPy8soupiucG3F6FPkJoVObswZ3HPV-n3eWItUhATtUujP2r4YaxGDRw",
  avatarAlt:
    "A high-quality, professional headshot of a male software developer in his late 20s. He has short dark hair, glasses, and is wearing a crisp white t-shirt under a light grey open button-down shirt. The background is a brightly lit, modern co-working space with subtle greenery. Bright, optimistic, professional aesthetic suitable for a tech platform profile.",
  bio: "Passionate about bridging the gap between design and engineering. I love helping folks transition from graphic design to frontend development, focusing on accessible UI patterns and systematic design thinking. Always happy to chat about React, CSS architecture, or design systems.",
  stats: {
    location: "San Francisco, CA (PST)",
    rating: 4.9,
    sessionCount: 42,
    responseTime: "2 hours",
  },
};

export const AVAILABILITY: AvailabilityItem[] = [
  { label: "Mentoring", status: "available" },
  { label: "Pair Programming", status: "busy" },
  { label: "Portfolio Review", status: "available" },
];

export const TEACHING_SKILLS: Skill[] = [
  { name: "React.js", level: "Expert" },
  { name: "CSS Architecture", level: "Advanced" },
  { name: "Design Systems", level: "Advanced" },
];

export const LEARNING_SKILLS: Skill[] = [
  { name: "Rust", level: "Beginner" },
  { name: "WebGL", level: "Beginner" },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "workspace_premium",
    label: "Top Mentor",
    badgeClassName: "bg-tertiary text-on-tertiary",
  },
  {
    icon: "local_fire_department",
    label: "50 Sessions",
    badgeClassName: "bg-primary-container text-on-primary-container",
  },
  {
    icon: "explore",
    label: "Guide",
    badgeClassName: "bg-secondary text-on-secondary",
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Nexus UI Kit",
    description:
      "A comprehensive, accessible React component library built for internal tooling. Features 40+ components with full keyboard navigation support.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDgKQcYBNs9fXPPFb3GWeWUsEPPhrHpsi6udzrZYfOdZljG9cFQXDrTrCCfvXIs_kT1tDoJiBkUpcEjtN4-1DERzR9HEnaWdis3H6iKr7YlM5o7fcXikm3E9OzrmGd1-3CwWXm1DrfDtKyCvo7pQOMCceDsOGcRVVQuL7Zzzo6OeVIescDDvC24GBAuQ_sALYqgE7iQs9wQTVLX4IFpj1zIiYhfs2URyRyezk_dFk59O9gBRwAMMgEiLg",
    imageAlt:
      "A clean, modern dashboard interface design displayed on an angled laptop screen mockup. The UI features crisp charts, a sidebar navigation, and a light color palette with indigo accents. High-quality product design presentation.",
    tags: [{ label: "React", emphasis: true }, { label: "Design System" }],
    size: "large",
  },
  {
    title: "HabitFlow App",
    description:
      "React Native mobile application focusing on micro-interactions and smooth gestures.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuByN-00ttPnBwDamYwW4kYCBwitIkOY0xeVg7BdIVHqnOyEtKISJx1ptzSh_bSDfFXowfnVpZ59jw8bIgNlznmn0yc14zlngBU6BaJPP4AqZk871ZJ5LQW7VN9SyKGqUvAXUZljGBeypOYtaNTFceil7YLdy1Xz3QnZP2BXQN7V5Wn09HAYpuqnJQURAWESH5-APqq8ch5K1L476OFS51gZAjGECuZWKEv865hWHVk3oYwZdp2OI1ltDw",
    imageAlt:
      "A mobile app interface showcasing a minimalist habit tracker. The screen shows a grid of small colored circles representing daily progress. Clean typography, generous whitespace, light mode design.",
    tags: [{ label: "Mobile" }],
    size: "small",
  },
  {
    title: "GraphQL Gateway",
    description:
      "Node.js middleware for unifying multiple REST endpoints into a single GraphQL schema.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCOE7__Pekv74vJ7fa8JiOiA2m2NVrqLtSIH4w-YS8vmytsV9BiNln1LlY0ih3dY13Mtc5qbrknemShrUX-brv--PYTLQfazRnLJO7qjo6UaBvv6y8t6wbCoIKMz0j0x8IAaDCnHRY0wgzgUcwXBA1QnlegHXJ8J4x6X2RUuDzlTRK0Mr3brSbPbyssbo_fbzPm8nlsHQomVVeKIiScWgYd97vlbRfiTs407B7eNL8IVgz0u4Ih6fp8-Q",
    imageAlt:
      "A stylized graphic of interlinked abstract nodes and flowing data lines in shades of deep blue and vibrant purple against a clean off-white background, representing an API architecture diagram.",
    tags: [{ label: "Backend" }],
    size: "small",
    openSource: true,
  },
];

export const REVIEWS: Review[] = [
  {
    authorName: "Sarah J.",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBypjttTtE96nc5FCWWIqhMWKR5YGBjA1fMYCtBXoaqzHTGYUm-lxgnCVjzR1vH-5ZMgxzF_JvXskb_-68woP6Zy7V1hUopfV1pccaGzyPwi40WORFDTKNA2vwIUSMFpWkkx_jdrCco4DkYV50ALyDEPAy3m-T34fVD3_BKils1crjfU7MsoNz2gUaGQcLMKRGGuX-6LlDZOcK44ccC0u9KsAj-qrvaR07aW4GODEbkm_6YXni9O0QEVw",
    role: "Mentee",
    timeAgo: "2 weeks ago",
    rating: 5,
    comment:
      "Alex was incredibly helpful in demystifying React hooks for me. He didn't just give me the answers, but guided me through the mental model. Highly recommend for anyone transitioning from vanilla JS!",
  },
  {
    authorName: "Marcus T.",
    initial: "M",
    role: "Peer Session",
    timeAgo: "1 month ago",
    rating: 4.5,
    comment:
      "Great pair programming session. We tackled a complex CSS Grid layout issue together. Alex has a great eye for detail and design systems.",
  },
];

export const AVERAGE_RATING = 4.9;

export const CATEGORIES: Category[] = [
  {
    title: "Technology",
    description: "Programming, Data Science, DevOps",
    icon: "code",
    mentorCount: 2450,
    color: "primary",
  },
  {
    title: "Creative",
    description: "UI/UX Design, Illustration, Video",
    icon: "palette",
    mentorCount: 1820,
    color: "tertiary",
  },
  {
    title: "Business",
    description: "Marketing, Product Mgmt, Sales",
    icon: "trending_up",
    mentorCount: 1100,
    color: "secondary",
  },
];

export const PROFILES: ProfileData[] = [PROFILE];

export const BENTO_CATEGORIES: BentoCategory[] = [
  {
    title: "Development & IT",
    description:
      "From frontend frameworks to cloud architecture, level up your technical stack.",
    icon: "terminal",
    iconBg: "bg-primary-container",
    iconText: "text-on-primary-container",
    hoverBorder: "hover:border-primary/30",
    size: "wide",
    tags: ["React", "Python", "AWS"],
  },
  {
    title: "Design",
    description: "UI/UX, branding, and motion design from industry pros.",
    icon: "brush",
    iconBg: "bg-tertiary-container",
    iconText: "text-on-tertiary-container",
    hoverBorder: "hover:border-tertiary/30",
    size: "tall",
    items: [
      { icon: "palette", label: "UI/UX Design" },
      { icon: "animation", label: "Motion Graphics" },
    ],
  },
  {
    title: "Marketing",
    description: "Growth strategies and SEO.",
    icon: "campaign",
    iconBg: "bg-secondary-container",
    iconText: "text-on-secondary-container",
    hoverBorder: "hover:border-secondary/30",
    size: "default",
  },
  {
    title: "Business",
    description: "Leadership and strategy.",
    icon: "business_center",
    iconBg: "bg-surface-container-highest",
    iconText: "text-on-surface",
    hoverBorder: "hover:border-primary/30",
    size: "default",
  },
];

export const DEFAULT_PROFILE_SLUG = PROFILE.slug;

export function getProfileBySlug(slug: string): ProfileData | undefined {
  return PROFILES.find((profile) => profile.slug === slug);
}

export const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: "home", icon: "home", label: "Home", href: "/" },
  { id: "explore", icon: "search", label: "Explore", href: "/explore" },
  { id: "learn", icon: "school", label: "Learn", href: "#" },
  {
    id: "profile",
    icon: "person",
    label: "Profile",
    href: `/profile/${DEFAULT_PROFILE_SLUG}`,
  },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "react-server-components",
    authorName: "David Chen",
    authorRole: "Senior Frontend Engineer at TechFlow",
    authorAvatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCGOYUAXlr_RVsCL6rb3nTPaTK_yOHA1vDzbbKj6zoKURr_g6GLokDdPPql3KqEZ8QC_-5SHuXyeVmnKkPp4dv49wU0kez0VO_7W52kkBpY92BFYM97Xi8k4pVpPZD3nVW0KxojDzHX-JuUL67f6zB8z-noO1Ywzmz6aSgTpdMvbijA0z1xnzFEEKunhs7kSZJ0PNB0vETCqpYXJPcKhvpXkowfHrei98b0875r-Rv5Ab31OuXNr_L0Ig",
    authorAvatarAlt: "David Chen profile portrait",
    timeAgo: "2 hours ago",
    content:
      'Just finished mentoring a brilliant junior dev on React Server Components. The "aha!" moment when they realized how it optimizes bundle size was incredibly rewarding.\n\nIf you are still on the fence about adopting RSCs, I highly recommend diving into the new documentation. It is a paradigm shift, but worth the learning curve. Anyone else exploring this in production?',
    tags: ["#ReactJS", "#Mentorship"],
    likes: 42,
    comments: 12,
  },
  {
    id: "design-systems-track",
    authorName: "Sarah Jenkins",
    authorRole: "UX/UI Designer • Design Systems",
    authorAvatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGe3fT_AFD_HsFIlttV9baax2s-s8IZXjM8w_Cq9q95v9ewf3huNafdYroYdrD0EqR4sl7ZPuleOhZ5NhBEYGP9irxVTwIizO1L8o2EqAOniPcRWrc3pPm1zi0ZLS8MBPhInbN-C2oyudxyeJ_LXPUqS_85Xxp_UNNimzFbz-mR-uQbwRlo2dd1oSbRkapYe8CB8dt9fKdtACC3B69g3XZ6A_EHxAbB5Afqrz8O9et4_AuBrMOBvdgsw",
    authorAvatarAlt: "Sarah Jenkins profile portrait",
    timeAgo: "5 hours ago",
    content:
      "Thrilled to announce that I have officially completed the Advanced Design Systems Strategy track! Huge thanks to my mentor on this platform for guiding me through the complexities of token management.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCkTYnxANWGqNDTFsmDzOWZwSz0xCgR1f7LLRkQfnyLmUXHwNRanJVCQxeAFugnFDSbjwzP2DKMQax58IbH_2uzKQ9GrwC51f1tvqZCDVRLJl9V_ST7vgJY0IWJzdKlhQJOmdRpJLM26lUcEDz7FfGkAUU4yDYDazfPqK_CeconcsVOAjHS0bKwksycrpdBNIb3kZjwA8YmkNghrYXFYNe6vuaaxZxWU8hc5I6kJarBqxQZsTfk3DPH7w",
    imageAlt: "Digital certificate of completion",
    likes: 128,
    comments: 24,
    liked: true,
  },
];

export const TRENDING_TOPICS: TrendingTopic[] = [
  { label: "#AIIntegration", postCount: "2.4k posts" },
  { label: "#LeadershipSkills", postCount: "1.8k posts" },
  { label: "#SystemDesign", postCount: "950 posts" },
];

export const SUGGESTED_CONNECTIONS: SuggestedConnection[] = [
  {
    name: "Marcus Vance",
    role: "VP of Engineering",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC_HuXOj_shMK2RXTEcZEMjRqArt5KqXHLP1pJaejKY0bHIW2zgOcqsdME91TLx9m1SKlNPfdywFsmpOixjxTSPNDaG5olmJEkItLgak4TAcNSHsJ2kQzgw_E3lXEFAALCgh4e7rvceNkZh9AJmjoPjGPj8_NJyVpnjJ4s919usVUdApnJRPJXn6B9QBig0PToWQVDXHAciOpGWQI-JvDyJ2XRcpsZUiC9RG4JXc4BJ_NnDe2sVQ3GPnw",
    avatarAlt: "Marcus Vance profile portrait",
  },
  {
    name: "Elena Rostova",
    role: "Product Strategist",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAo7y8sL8HseOnL4v2iEwjnJj3IcG30zOsm1R10rWe_VXlsaNu6p9PMu4CB4TNQCuqafHDZ266RU921txas-5_XIiB7ciB2Ura46sNwDGB6eGEpK9EPLKetf9iIrByyqdFTKejD9Txm_YIPouaC7Y3rDFomF7dAbhKzXGR43XvlA__kEeK7SftJFz8k-jyQgG2PqAMTZNWkwU4mFWFy-cWIgYKLemWZuYKhFZ5KPp-fHcX9nTrj8XSROA",
    avatarAlt: "Elena Rostova profile portrait",
  },
];

export const MENTOR_FILTER_SKILLS = [
  "PHP",
  "Symfony",
  "React.js",
  "TypeScript",
  "Docker",
  "Python",
  "UI/UX Design",
];
export const MENTOR_FILTER_AVAILABILITY = ["Any time", "This week", "Weekends"];

export const SESSION_TABS: SessionTabConfig[] = [
  { key: "upcoming", label: "Upcoming", count: 3 },
  { key: "pending", label: "Pending Requests" },
  { key: "past", label: "Past History" },
];

export const UPCOMING_SESSIONS: SessionItem[] = [
  {
    id: "live-react-review",
    title: "React Architecture Review",
    personName: "Sarah Jenkins",
    personRole: "Mentor",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCtQ1Xb3SJ4Yjkxj1TpZhuug2FK5LpWcIfusraJ-zc1UEiuMGerCVmB9Vri4BFAvt_obJPDM3nIOTIq9kq-O_OROePW-mQxrMv5ewdEa6Vwu54Yg4cMzFODfIaSJ1mR1XxhT3TVNlAZo022BAaiu0LsqMh-1jnr2DiqNo-JYCgaYbw87OaeBpWLWlUEbLnmPhD5eum5BAezrgTloxet2QhBZGgdo-4FCSpGFMJ8x63S5Yc6zzsce6edJQ",
    imageAlt: "Sarah Jenkins profile portrait",
    status: "live",
    statusLabel: "Live Now",
    timeLabel: "10:00 AM - 11:00 AM",
    dateLabel: "Today",
    primaryActionLabel: "Join Session",
    secondaryActionLabel: "More",
    primaryActionVariant: "primary",
    accentClass: "bg-secondary",
    dotClass: "bg-secondary pulse-emerald",
  },
  {
    id: "design-fundamentals",
    title: "Design System Fundamentals",
    personName: "David Chen",
    personRole: "Mentee",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDrBrf5hXpDNcaUBdWZaDg_JbTtd0vcCTPpVbUajG_etww2BMPf-FzUlYNdkkUtxaukB7ov0a4SKIq10CpL-AMiHXQSD6-HIXLb9FXCEYZN6LGeXMzw6QbynXIJyc8SiYWWz_zrQznSTqo-MzY42mgfZOBK8FqykkzGJzel0XvB1ns3-Ng_coxV8xVz3YYMpLz7Vgm0NKheRNM1lxMF8Hzi9Ck3RnDDblC-ic4MfTnpyomHTijHE4sQdA",
    imageAlt: "David Chen profile portrait",
    status: "upcoming",
    statusLabel: "Tomorrow",
    timeLabel: "Oct 25, 2:00 PM",
    dateLabel: "Oct 25, 2:00 PM",
    primaryActionLabel: "Reschedule",
    secondaryActionLabel: "View Details",
    primaryActionVariant: "secondary",
    accentClass: "bg-primary",
    dotClass: "bg-primary",
  },
];

export const PENDING_REQUESTS: SessionItem[] = [];

export const PAST_SESSIONS: SessionItem[] = [
  {
    id: "intro-ts",
    title: "Intro to TypeScript",
    personName: "Elena Rodriguez",
    personRole: "Mentee",
    imageUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
    imageAlt: "Elena Rodriguez profile portrait",
    status: "completed",
    statusLabel: "Completed",
    timeLabel: "Oct 20, 2023",
    dateLabel: "Oct 20, 2023",
    primaryActionLabel: "Leave Review",
    primaryActionVariant: "secondary",
  },
];

export const MENTORS: MentorListItem[] = [
  {
    name: "David Chen",
    title: "Senior Frontend Engineer at TechFlow",
    rating: 4.9,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCRm2yTat-y21A_2rJCxRyZjheO3rikO-uGNTF8gLGy1CbyWVAmlqnj2E3PyOC_ho9uLgW2-HEqTupcAtuTP09xdQuQGqQqbFCv175TdQrG2ytkPCBIb6Uhv87ggiJ5TBOXizoiQuUM1gAeWCnE3JRNPvFQNtAhxVhmh6yH3gEZLxyTyqJe3eQk-qMJJHtOpGO_Lkb871SAqmPo2bfC55QBFoGpVWjuKIeZZOZZglPjpkL_Q-RMU_gM3Q",
    accent: "from-surface-container-highest to-primary-fixed-dim",
    tags: [
      {
        label: "React",
        tone: "border-l-2 border-secondary bg-primary/10 text-primary",
      },
      {
        label: "TypeScript",
        tone: "border-l-2 border-[#7c3aed] bg-primary/10 text-primary",
      },
      {
        label: "Next.js",
        tone: "border-l-2 border-primary bg-primary/10 text-primary",
      },
    ],
    availability: "Available this week",
    dotClass: "bg-secondary",
  },
  {
    name: "Sarah Jenkins",
    title: "Lead Product Designer",
    rating: 5.0,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBT8tYbNjIDTTRRDhCBiJ7wn4lDT2lGIe_xFQlEko5EyVUJ-ECkZJ-QOTUogy-a9LehfKn6EW61V8cCg3r6-7QuBpSYgwnnpD1H3Bc7W4BSDFj1gJwRvizgR2cJI67A_TEJT4I8UlDLJj2bn6CTePaJXsGaeFb3aguwXmGV3QnIxaJGgyLe1DsBHw5cS34bZkIiC6u59ux4Ur6JxdOyz7yio8P77qfoMGWL5MpmV3AY4odK8bylw_71NQ",
    accent: "from-tertiary-fixed to-surface-container-highest",
    tags: [
      {
        label: "UI/UX Design",
        tone: "border-l-2 border-[#7c3aed] bg-primary/10 text-primary",
      },
      {
        label: "Figma",
        tone: "border-l-2 border-secondary bg-primary/10 text-primary",
      },
      {
        label: "Design Systems",
        tone: "border-l-2 border-primary bg-primary/10 text-primary",
      },
    ],
    availability: "Available now",
    dotClass: "bg-secondary",
  },
  {
    name: "Marcus Johnson",
    title: "VP of Growth Marketing",
    rating: 4.8,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCcRGZS9d_9bvFb46iUXFSFBsD8SGIQ0TPv8hQlCFMdx1OYDvQ5KrOHpMCuQPyqi07CL4340yadrfKMeI7kD-B3P9lUPWSqoANVUBePN3YtHIjiq3UfvVvd8pB3b3mgbMj-fZ0d-bv6Aq3gkeDCXGH_gu--l7pOHdDyIcieJ6rYFV7Ukt2XnfSF_NEANwQQ99OALZXf-YNJ3SVvcqQGd4-3OMHfYS1jGN7QdNwC2vra49JjFrw4dosfhg",
    accent: "from-surface-variant to-secondary-container",
    tags: [
      {
        label: "Growth Strategy",
        tone: "border-l-2 border-secondary bg-primary/10 text-primary",
      },
      {
        label: "B2B Marketing",
        tone: "border-l-2 border-secondary bg-primary/10 text-primary",
      },
      {
        label: "SEO",
        tone: "border-l-2 border-primary bg-primary/10 text-primary",
      },
    ],
    availability: "Available next week",
    dotClass: "bg-primary",
  },
];

export const SIDEBAR_NAV_ITEMS: SidebarNavItem[] = [
  { icon: "dashboard", label: "Overview", href: "/dashboard" },
  { icon: "calendar_month", label: "Sessions", href: "/sessions" },
  { icon: "people", label: "Mentors", href: "/mentors" },
  { icon: "bookmark", label: "Saved", href: "/dashboard" },
  { icon: "settings", label: "Settings", href: "/dashboard" },
];

export const DASHBOARD_SIDEBAR_USER = {
  avatarUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwl4QZGS4hPoGX_8TnhIswOaX8FP5Ifv_bm6lu8MxbknC--lqrlXDxaC6RGRilcEY9kRrHXTfQy98ldtzOkg2xYKCrdhP_kgxoR-6Ni5HYydTWtDwZag3SdsYi2BRxNic575y4JY-WEoSm5u9CbwLQGdxChpmFCwtbAjEhkl86JE_-Ta6hoM2CV3zvwpWTivlPy8soupiucG3F6FPkJoVObswZ3HPV-n3eWItUhATtUujP2r4YaxGDRw",
  avatarAlt: "Alex Chen profile avatar",
  roleLabel: "Alex Chen",
  levelLabel: "Advanced learner · Level 6",
};

export const DASHBOARD_STATS: DashboardStat[] = [
  {
    icon: "group",
    iconColor: "text-primary",
    badgeLabel: "Live",
    badgeAccent: true,
    label: "Active Mentees",
    value: "18",
  },
  {
    icon: "schedule",
    iconColor: "text-tertiary",
    badgeLabel: "This month",
    badgeAccent: false,
    label: "Sessions",
    value: "24",
  },
  {
    icon: "trending_up",
    iconColor: "text-secondary",
    badgeLabel: "+12%",
    badgeAccent: true,
    label: "Growth",
    value: "8.4%",
  },
];

export const DASHBOARD_SESSIONS: DashboardSession[] = [
  {
    id: "s1",
    timeLabel: "Tue",
    time: "10",
    title: "React Performance Review",
    subtitle: "with Priya N. · 1:00 PM - 2:00 PM",
    live: true,
    actionLabel: "Join Session",
    actionVariant: "primary",
  },
  {
    id: "s2",
    timeLabel: "Wed",
    time: "14",
    title: "CSS Architecture Clinic",
    subtitle: "with Marcus T. · 2:30 PM - 3:15 PM",
    live: false,
    actionLabel: "Prepare",
    actionVariant: "secondary",
  },
  {
    id: "s3",
    timeLabel: "Fri",
    time: "18",
    title: "Portfolio Feedback Loop",
    subtitle: "with Elena V. · 10:00 AM - 11:00 AM",
    live: false,
    actionLabel: "View Details",
    actionVariant: "secondary",
  },
];

export const DASHBOARD_MENTORS: DashboardMentor[] = [
  {
    name: "Priya Nair",
    role: "Frontend Systems Lead",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBypjttTtE96nc5FCWWIqhMWKR5YGBjA1fMYCtBXoaqzHTGYUm-lxgnCVjzR1vH-5ZMgxzF_JvXskb_-68woP6Zy7V1hUopfV1pccaGzyPwi40WORFDTKNA2vwIUSMFpWkkx_jdrCco4DkYV50ALyDEPAy3m-T34fVD3_BKils1crjfU7MsoNz2gUaGQcLMKRGGuX-6LlDZOcK44ccC0u9KsAj-qrvaR07aW4GODEbkm_6YXni9O0QEVw",
    avatarAlt: "Priya Nair profile portrait",
    rating: 4.9,
    sessionCount: 120,
    tags: [
      { label: "React", accent: "secondary" },
      { label: "Architecture", accent: "neutral" },
    ],
  },
  {
    name: "Marcus Lee",
    role: "Design Systems Mentor",
    avatarUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAJfzvm5fPCaTSeFHt-XtLwT2YZAmrvEtX_n_U66PH_UkU-bQfZvFrzxIHXvK_kgq8sdd92hDm74OSRcBrPlRl3S7RNmL7xRQ1EMp-AhPPcX_GnkMCVJ64Nzsg0NXHYsgvDQE9x3eZ9mx2nxvHFTV8tL8mzoIG-kGseWnVOp_kGAm497njNr0CquRqXRb_gNtNrEkX-bopV8E25H6QOt-LvV25WOCsA71lBoqDdmIE64IffbmRuz_IdjA",
    avatarAlt: "Marcus Lee profile portrait",
    rating: 4.8,
    sessionCount: 92,
    tags: [
      { label: "UI Systems", accent: "gold" },
      { label: "Accessibility", accent: "neutral" },
    ],
  },
];
