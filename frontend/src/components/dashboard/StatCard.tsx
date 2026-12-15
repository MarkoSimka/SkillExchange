import { MaterialIcon } from '../common/MaterialIcon';
import type { DashboardStat } from '../../types';

export function StatCard({ stat }: { stat: DashboardStat }) {
  const { icon, iconColor, badgeLabel, badgeAccent, label, value } = stat;

  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-primary/30 transition-all">
      <div className="flex items-center justify-between mb-4">
        <MaterialIcon icon={icon} className={`text-3xl ${iconColor}`} />
        <span
          className={`text-xs px-2 py-1 rounded-full font-label-sm ${
            badgeAccent ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container-high text-on-surface-variant'
          }`}
        >
          {badgeLabel}
        </span>
      </div>
      <h3 className="font-label-md text-label-md text-on-surface-variant mb-1">{label}</h3>
      <p className="font-display-lg text-display-lg text-on-surface">{value}</p>
    </div>
  );
}