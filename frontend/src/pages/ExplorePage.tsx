import { useNavigate } from 'react-router-dom';
import { TopNavBar } from '../components/layout/TopNavBar';
import { BottomNavBar } from '../components/layout/BottomNavBar';
import { HeroSearchSection } from '../components/explore/HeroSearchSection';
import { CategoriesSection } from '../components/explore/CategoriesSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BOTTOM_NAV_ITEMS, CATEGORIES, NAV_AVATAR, NAV_LINKS, DEFAULT_PROFILE_SLUG } from '../data/mockData';

/** The "Discover Skills" / Explore landing page, reached via the Explore nav item. */
export function ExplorePage() {
  useDocumentTitle('SkillExchange - Explore Skills');
  const navigate = useNavigate();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      navigate(`/mentors?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/mentors');
    }
  };

  return (
    <div className="min-h-screen font-body-md text-body-md bg-surface-bright text-on-surface">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={NAV_AVATAR.url}
        avatarAlt={NAV_AVATAR.alt}
        search={{ placeholder: 'Search skills...', onSearch: handleSearch }}
        profileHref={`/profile/${DEFAULT_PROFILE_SLUG}`}
      />

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12 mb-24 md:mb-0">
        <HeroSearchSection
          title="Discover Your Next Skill"
          subtitle="Connect with expert mentors and master technical proficiencies through personalized 1-on-1 sessions."
          placeholder="What do you want to learn? (e.g., Python, UI Design, Negotiation)"
          onSearch={handleSearch}
        />

        <CategoriesSection
          title="Browse Categories"
          categories={CATEGORIES}
          onViewAll={() => navigate('/mentors')}
        />
      </main>

      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
    </div>
  );
}