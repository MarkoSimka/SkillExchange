import { MaterialIcon } from '../common/MaterialIcon';
import type { Achievement } from '../../types';

interface AchievementsCardProps {
  achievements: Achievement[];
}

export function AchievementsCard({ achievements }: AchievementsCardProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Achievements</h3>
      <div className="grid grid-cols-3 gap-4">
        {achievements.map((achievement) => (
          <div key={achievement.label} className="flex flex-col items-center gap-2" title={achievement.label}>
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center shadow-sm ${achievement.badgeClassName}`}
            >
              <MaterialIcon icon={achievement.icon} />
            </div>
            <span className="font-label-sm text-label-sm text-center text-on-surface-variant leading-tight">
              {achievement.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
