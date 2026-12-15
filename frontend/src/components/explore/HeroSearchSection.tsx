import { useState } from 'react';
import { MaterialIcon } from '../common/MaterialIcon';

interface HeroSearchSectionProps {
  title: string;
  subtitle: string;
  placeholder: string;
  onSearch?: (query: string) => void;
}

export function HeroSearchSection({ title, subtitle, placeholder, onSearch }: HeroSearchSectionProps) {
  const [query, setQuery] = useState('');

  return (
    <section className="text-center max-w-3xl mx-auto mb-16">
      <h1 className="font-display-lg text-display-lg text-on-background mb-4">{title}</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">{subtitle}</p>

      <form
        className="relative w-full max-w-2xl mx-auto"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch?.(query);
        }}
      >
        <MaterialIcon
          icon="search"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[24px]"
        />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          type="text"
          placeholder={placeholder}
          className="w-full pl-12 pr-32 py-4 bg-surface-container-lowest rounded-xl border border-outline-variant focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none text-body-md font-body-md shadow-sm transition-all"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-on-primary px-6 py-2 rounded-lg font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors h-[calc(100%-16px)]"
        >
          Search
        </button>
      </form>
    </section>
  );
}