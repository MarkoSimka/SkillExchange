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

export interface SidebarNavItem {
  icon: IconName;
  label: string;
  href: string;
}

export interface ApiResponse<T = unknown> {
  error: boolean;
  data: {
    message: string;
    result?: T;
    token?: string;
    user?: unknown;
    mentors?: unknown[];
    pagination?: PaginationMeta;
    reviews?: unknown[];
    averageRating?: number;
    count?: number;
    [key: string]: unknown;
  };
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
