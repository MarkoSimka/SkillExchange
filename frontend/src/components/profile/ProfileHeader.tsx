import { MaterialIcon } from "../common/MaterialIcon";
import type { ProfileData } from "../../types";

interface ProfileHeaderProps {
  profile: ProfileData;
  isOwnProfile?: boolean;
  onRequestSession?: () => void;
  onEditProfile?: () => void;
}

export function ProfileHeader({
  profile,
  isOwnProfile,
  onRequestSession,
  onEditProfile,
}: ProfileHeaderProps) {
  const { name, title, verified, avatarUrl, avatarAlt, bio, stats } = profile;

  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 mb-8 shadow-sm flex flex-col md:flex-row gap-8 items-start md:items-center relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-md flex-shrink-0 z-10">
        <img
          alt={avatarAlt}
          className="w-full h-full object-cover"
          src={avatarUrl}
        />
      </div>

      <div className="flex-grow z-10 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
          <div>
            <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-1">
              {name}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant flex items-center gap-2">
              {title}
              {verified && (
                <span
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container"
                  title="Verified Professional"
                >
                  <MaterialIcon
                    icon="verified"
                    filled
                    className="text-[14px]"
                  />
                </span>
              )}
            </p>
          </div>

          {isOwnProfile ? (
            <button
              type="button"
              onClick={onEditProfile}
              className="bg-surface-container border border-outline-variant text-on-surface h-[44px] px-6 rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
            >
              <MaterialIcon icon="edit" className="text-[18px]" />
              Edit Profile
            </button>
          ) : (
            <button
              type="button"
              onClick={onRequestSession}
              className="bg-primary text-on-primary h-[44px] px-6 rounded-lg font-label-md text-label-md hover:bg-primary-fixed-dim hover:text-on-primary-fixed transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap"
            >
              <MaterialIcon icon="calendar_month" className="text-[18px]" />
              Request Session
            </button>
          )}
        </div>

        <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl mt-4">
          {bio}
        </p>

        <div className="flex flex-wrap gap-4 mt-6">
          <div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-body-sm">
            <MaterialIcon icon="location_on" className="text-[18px]" />
            {stats.location}
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-body-sm">
            <MaterialIcon icon="star" className="text-[18px]" />
            {stats.rating.toFixed(1)} ({stats.sessionCount} Sessions)
          </div>
          <div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-body-sm">
            <MaterialIcon icon="schedule" className="text-[18px]" />
            Usually responds in {stats.responseTime}
          </div>
        </div>
      </div>
    </div>
  );
}
