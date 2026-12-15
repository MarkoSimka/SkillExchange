import { ProjectCard } from './ProjectCard';
import type { Project } from '../../types';

interface FeaturedProjectsSectionProps {
  projects: Project[];
  onViewAll?: () => void;
}

export function FeaturedProjectsSection({ projects, onViewAll }: FeaturedProjectsSectionProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">Featured Projects</h3>
        <button
          type="button"
          onClick={onViewAll}
          className="font-label-md text-label-md text-primary hover:text-primary-fixed-dim transition-colors"
        >
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  );
}
