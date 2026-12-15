import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { TopNavBar } from "../components/layout/TopNavBar";
import { BottomNavBar } from "../components/layout/BottomNavBar";
import { MentorCard } from "../components/mentor/MentorCard";
import { MentorFilterSidebar } from "../components/mentor/MentorFilterSidebar";
import { MentorPagination } from "../components/mentor/MentorPagination";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useMentorsData } from "../hooks/useMentorsData";
import { useAuth } from "../context/AuthContext";
import { skillsApi } from "../api/skills";
import {
  BOTTOM_NAV_ITEMS,
  MENTOR_FILTER_AVAILABILITY,
  MENTOR_FILTER_SKILLS,
  NAV_LINKS,
} from "../data/mockData";

export function MentorPage() {
  useDocumentTitle("Mentors - SkillExchange");
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || undefined;
  const initialSkill = searchParams.get("skills") || undefined;

  const { user } = useAuth();
  const { mentors, pagination, isLoading, error, filters, setFilters } =
    useMentorsData({ limit: 12, q: initialQ, skills: initialSkill });

  // Fetch skill names dynamically from MySQL; fall back to static list on error
  const [skillOptions, setSkillOptions] =
    useState<string[]>(MENTOR_FILTER_SKILLS);
  useEffect(() => {
    skillsApi
      .getSkills()
      .then((data) => {
        const names = (data ?? []).map((s) => s.name).filter(Boolean);
        if (names.length > 0) setSkillOptions(names);
      })
      .catch(() => {
        /* silently use fallback */
      });
  }, []);

  const avatarUrl =
    user?.avatarUrl ??
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username ?? "U")}&background=random`;
  const avatarAlt = user ? `${user.username} avatar` : "Your avatar";

  return (
    <div className="min-h-screen bg-surface-bright text-on-surface font-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={avatarUrl}
        avatarAlt={avatarAlt}
        search={{
          placeholder: "Search mentors, skills...",
          onSearch: (q) => setFilters({ q: q || undefined, page: 1 }),
        }}
        profileHref={user?.slug ? `/profile/${user.slug}` : "#"}
      />

      <div className="max-w-container-max mx-auto w-full px-margin-mobile md:px-margin-desktop py-8 flex flex-col md:flex-row gap-8">
        <MentorFilterSidebar
          skills={skillOptions}
          availability={MENTOR_FILTER_AVAILABILITY}
          selectedSkill={filters.skills}
          onSelectSkill={(skill) =>
            setFilters({ skills: skill || undefined, page: 1 })
          }
          searchQuery={filters.q}
          onSearchChange={(q) => setFilters({ q: q || undefined, page: 1 })}
          onClearAll={() =>
            setFilters({ skills: undefined, q: undefined, page: 1 })
          }
        />

        <main className="flex-1 flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-display-lg font-display-lg text-on-surface mb-2">
                Expert Mentors
              </h1>
              <p className="text-body-lg font-body-lg text-on-surface-variant">
                Find the perfect guide for your professional growth.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2">
              <span className="text-body-sm font-body-sm text-on-surface-variant">
                Sort by:
              </span>
              <select
                value={filters.sort ?? "recommended"}
                onChange={(e) =>
                  setFilters({ sort: e.target.value as any, page: 1 })
                }
                className="bg-surface-container-lowest border border-outline-variant rounded-lg text-body-sm font-body-sm py-2 pl-3 pr-8 focus:ring-1 focus:ring-primary focus:border-primary outline-none cursor-pointer text-on-surface"
              >
                <option value="recommended">Recommended</option>
                <option value="rating">Highest Rated</option>
                <option value="sessions">Most Sessions</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-error/30 bg-error/10 p-6 text-center text-body-md text-error">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
            {isLoading
              ? [1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-64 animate-pulse rounded-2xl border border-outline-variant bg-surface-container-lowest"
                  />
                ))
              : mentors.map((mentor) => (
                  <MentorCard key={mentor.name} mentor={mentor} />
                ))}
          </div>

          {!isLoading && !error && mentors.length === 0 && (
            <div className="rounded-xl border border-dashed border-outline-variant bg-surface-container-lowest p-8 text-center">
              <p className="text-headline-sm font-headline-sm text-on-surface">
                No mentors found.
              </p>
              <p className="mt-2 text-body-md font-body-md text-on-surface-variant">
                Try adjusting your filters.
              </p>
            </div>
          )}

          {!isLoading && (
            <MentorPagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={(page) => setFilters({ page })}
            />
          )}
        </main>
      </div>

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
      <div className="h-20 md:hidden w-full" />
    </div>
  );
}

export default MentorPage;
