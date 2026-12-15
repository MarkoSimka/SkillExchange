import type { SessionTabConfig, SessionTabKey } from '../../types';

interface SessionTabsProps {
  tabs: SessionTabConfig[];
  activeTab: SessionTabKey;
  onTabChange?: (key: SessionTabKey) => void;
}

export function SessionTabs({ tabs, activeTab, onTabChange }: SessionTabsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabChange?.(tab.key)}
            className={
              isActive
                ? 'rounded-full bg-primary px-4 py-2 text-label-md font-label-md text-on-primary shadow-sm'
                : 'rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 text-label-md font-label-md text-on-surface-variant transition-colors hover:border-primary/30 hover:text-primary'
            }
          >
            <span className="inline-flex items-center gap-2">
              {tab.label}
              {typeof tab.count === 'number' && (
                <span
                  className={
                    isActive
                      ? 'min-w-5 rounded-full bg-white/20 px-1.5 py-0.5 text-[11px] font-semibold text-on-primary'
                      : 'min-w-5 rounded-full bg-surface-container px-1.5 py-0.5 text-[11px] font-semibold text-on-surface-variant'
                  }
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}