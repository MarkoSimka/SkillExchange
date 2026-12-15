import { MaterialIcon } from '../common/MaterialIcon';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { title, description, imageUrl, imageAlt, tags, size, openSource } = project;

  if (size === 'large') {
    return (
      <div className="md:col-span-2 group cursor-pointer card-hover border border-outline-variant rounded-lg overflow-hidden flex flex-col md:flex-row bg-surface-bright">
        <div className="w-full md:w-1/2 h-48 md:h-auto overflow-hidden">
          <img
            alt={imageAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={imageUrl}
          />
        </div>
        <div className="p-5 flex flex-col justify-center w-full md:w-1/2">
          <ProjectTags tags={tags} className="mb-2" />
          <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2 group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center gap-1 text-primary font-label-md text-label-md">
            View Case Study
            <MaterialIcon icon="arrow_forward" className="text-[16px]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group cursor-pointer card-hover border border-outline-variant rounded-lg overflow-hidden flex flex-col bg-surface-bright">
      <div className="w-full h-40 overflow-hidden relative">
        <img
          alt={imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={imageUrl}
        />
        {openSource && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
            <span className="text-white font-label-sm text-label-sm flex items-center gap-1">
              <MaterialIcon icon="code" className="text-[14px]" /> Open Source
            </span>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <h4 className="font-headline-sm text-[18px] text-on-surface mb-1 group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mb-3">{description}</p>
        </div>
        <ProjectTags tags={tags} />
      </div>
    </div>
  );
}

function ProjectTags({ tags, className = '' }: { tags: Project['tags']; className?: string }) {
  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      {tags.map((tag) => (
        <span
          key={tag.label}
          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
            tag.emphasis ? 'bg-primary-container/10 text-primary' : 'bg-surface-container-high text-on-surface-variant'
          }`}
        >
          {tag.label}
        </span>
      ))}
    </div>
  );
}
