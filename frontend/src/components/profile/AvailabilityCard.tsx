import type { AvailabilityItem } from '../../types';

interface AvailabilityCardProps {
  items: AvailabilityItem[];
}

export function AvailabilityCard({ items }: AvailabilityCardProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Availability</h3>
      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${item.status === 'available' ? 'bg-secondary' : 'bg-outline-variant'}`} />
            <span
              className={`font-body-md text-body-md ${
                item.status === 'available' ? 'text-on-surface' : 'text-on-surface-variant'
              }`}
            >
              {item.label} ({item.status === 'available' ? 'Available' : 'Busy'})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
