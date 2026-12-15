import { MaterialIcon } from "../common/MaterialIcon";
import { SkillChip } from "./SkillChip";
import type { Skill } from "../../types";

interface ExpertiseCardProps {
  teaching: Skill[];
  learning: Skill[];
  isOwnProfile?: boolean;
  onEditSkills?: () => void;
}

export function ExpertiseCard({
  teaching,
  learning,
  isOwnProfile,
  onEditSkills,
}: ExpertiseCardProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm relative">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">
          Expertise
        </h3>
        {isOwnProfile ? (
          <button
            type="button"
            onClick={onEditSkills}
            className="text-primary hover:bg-primary/10 p-2 rounded-full transition-colors flex items-center justify-center"
            aria-label="Edit Skills"
          >
            <MaterialIcon icon="edit" className="text-[20px]" />
          </button>
        ) : (
          <MaterialIcon icon="tune" className="text-outline-variant mt-1" />
        )}
      </div>

      <SkillGroup title="Teaching" skills={teaching} className="mb-5" />
      <SkillGroup title="Learning" skills={learning} />
    </div>
  );
}

function SkillGroup({
  title,
  skills,
  className = "",
}: {
  title: string;
  skills: Skill[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-3">
        {title}
      </h4>
      <div className="flex flex-col gap-2">
        {skills.map((skill) => (
          <SkillChip key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}
