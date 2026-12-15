import type { Skill } from "../../types";

interface SkillChipProps {
  skill: Skill;
}

/** Border color + label color scale by proficiency: Expert > Advanced > Beginner. */
const LEVEL_STYLES: Record<
  Skill["level"],
  { border: string; label: string; background: string }
> = {
  Expert: {
    border: "border-secondary-container",
    label: "text-secondary",
    background: "bg-primary-container/10",
  },
  Advanced: {
    border: "border-primary",
    label: "text-primary",
    background: "bg-primary-container/10",
  },
  Beginner: {
    border: "border-outline",
    label: "text-on-surface-variant",
    background: "bg-surface-container-high",
  },
};

export function SkillChip({ skill }: SkillChipProps) {
  // Backend may send the level in lowercase (e.g. "beginner"); normalize before lookup.
  const level = (skill.level.charAt(0).toUpperCase() +
    skill.level.slice(1).toLowerCase()) as Skill["level"];
  const styles = LEVEL_STYLES[level] ?? LEVEL_STYLES.Beginner;
  return (
    <div
      className={`flex items-center justify-between ${styles.background} border-l-2 ${styles.border} rounded-r-md px-3 py-2`}
    >
      <span className="font-body-sm text-body-sm text-on-surface font-medium">
        {skill.name}
      </span>
      <span className={`font-label-sm text-label-sm ${styles.label}`}>
        {level}
      </span>
    </div>
  );
}
