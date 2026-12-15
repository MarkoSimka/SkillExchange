import { Link } from "react-router-dom";
import { MaterialIcon } from "../common/MaterialIcon";
import type { MentorListItem } from "../../types";

interface MentorCardProps {
  mentor: MentorListItem;
}

export function MentorCard({ mentor }: MentorCardProps) {
  const profileUrl = `/profile/${mentor.slug || mentor.name}`;
  return (
    <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-lg hover:border-primary/30 transition-all duration-300 group flex flex-col h-full relative">
      <div className="absolute top-4 right-4 z-10 bg-surface-container-lowest/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1 shadow-sm border border-outline-variant">
        <MaterialIcon
          icon="star"
          filled
          className="text-[14px] text-[#F59E0B]"
        />
        <span className="text-label-sm font-label-sm text-on-surface">
          {mentor.rating.toFixed(1)}
        </span>
      </div>

      <div
        className={`h-24 bg-gradient-to-r ${mentor.accent} relative w-full`}
      />

      <div className="px-6 pb-6 pt-0 flex flex-col flex-1 relative">
        <div className="w-16 h-16 rounded-full border-4 border-surface-container-lowest bg-surface-variant overflow-hidden -mt-8 mb-3 z-10 shadow-sm">
          <img
            alt={mentor.name}
            className="w-full h-full object-cover"
            src={mentor.image}
          />
        </div>

        <div className="mb-4">
          <h3 className="text-headline-sm font-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {mentor.name}
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            {mentor.title}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {mentor.tags.map((tag) => (
            <span
              key={tag.label}
              className={`text-label-sm font-label-sm px-2 py-1 rounded ${tag.tone}`}
            >
              {tag.label}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className={`w-2 h-2 rounded-full ${mentor.dotClass}`} />
            <span className="text-label-sm font-label-sm text-on-surface-variant">
              {mentor.availability}
            </span>
          </div>

          <Link
            to={profileUrl}
            className="inline-flex items-center justify-center h-10 px-4 bg-primary text-on-primary rounded-lg text-label-md font-label-md hover:bg-primary/90 transition-colors"
          >
            View Profile
          </Link>
        </div>
      </div>
    </article>
  );
}
