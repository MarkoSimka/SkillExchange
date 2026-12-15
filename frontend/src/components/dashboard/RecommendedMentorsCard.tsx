import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { MaterialIcon } from '../common/MaterialIcon';
import type { DashboardMentor, TagAccent } from '../../types';

interface RecommendedMentorsCardProps {
  mentors: DashboardMentor[];
}

const TAG_CLASS: Record<TagAccent, string> = {
  secondary: 'bg-primary/10 text-primary border-l-2 border-secondary',
  gold: 'bg-primary/10 text-primary border-l-2 border-[#FFD700]',
  neutral: 'bg-surface-container-high text-on-surface-variant',
};

export function RecommendedMentorsCard({ mentors }: RecommendedMentorsCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)] h-full overflow-hidden flex flex-col">
      <div className="p-6 border-b border-outline-variant">
        <h2 className="font-headline-sm text-headline-sm text-on-surface">Recommended Mentors</h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Based on your learning goals</p>
      </div>
      <div className="p-6 flex flex-col gap-6 flex-1 overflow-y-auto">
        {mentors.map((mentor, index) => (
          <Fragment key={mentor.name}>
            {index > 0 && <hr className="border-outline-variant" />}
            <MentorCard mentor={mentor} />
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function MentorCard({ mentor }: { mentor: DashboardMentor }) {
  const { name, role, avatarUrl, avatarAlt, rating, sessionCount, tags } = mentor;

  return (
    <div className="flex flex-col gap-3 group">
      <div className="flex items-start gap-4">
        <img
          alt={avatarAlt}
          className="w-14 h-14 rounded-full object-cover border-2 border-surface-container-lowest shadow-sm"
          src={avatarUrl}
        />
        <div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{role}</p>
          <div className="flex items-center gap-1 mt-1">
            <MaterialIcon icon="star" className="text-tertiary text-[16px]" />
            <span className="font-label-sm text-label-sm text-on-surface">{rating.toFixed(1)}</span>
            <span className="text-outline text-xs mx-1">•</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant text-xs">{sessionCount}</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag : { label: string; accent: TagAccent }) => (
          <span key={tag.label} className={`font-label-sm text-label-sm px-2 py-1 rounded-r ${TAG_CLASS[tag.accent]}`}>
            {tag.label}
          </span>
        ))}
      </div>
      <Link
        to={`/profile/${mentor.slug || mentor.name}`}
        className="mt-2 w-full h-10 inline-flex items-center justify-center bg-surface-container-lowest text-primary border border-primary rounded-lg font-label-md text-label-md hover:bg-primary/5 transition-colors"
      >
        View Profile
      </Link>
    </div>
  );
}