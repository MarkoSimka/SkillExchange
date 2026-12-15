import { TopNavBar } from '../components/layout/TopNavBar';
import { BottomNavBar } from '../components/layout/BottomNavBar';
import { HeroSection } from '../components/home/HeroSection';
import { CategoriesBento } from '../components/home/CategoriesBento';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { BENTO_CATEGORIES, BOTTOM_NAV_ITEMS, DEFAULT_PROFILE_SLUG, NAV_AVATAR, NAV_LINKS } from '../data/mockData';

export function HomePage() {
  useDocumentTitle('SkillExchange - Master any skill, teach what you love');

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      <TopNavBar
        brand="SkillExchange"
        links={NAV_LINKS}
        avatarUrl={NAV_AVATAR.url}
        avatarAlt={NAV_AVATAR.alt}
        profileHref={`/profile/${DEFAULT_PROFILE_SLUG}`}
        search={{ placeholder: 'Search skills...' }}
      />
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-24 md:pb-32 pt-8 md:pt-16">
        <HeroSection />
        <CategoriesBento categories={BENTO_CATEGORIES} />
      </main>
      <BottomNavBar items={BOTTOM_NAV_ITEMS} />
    </div>
  );
}