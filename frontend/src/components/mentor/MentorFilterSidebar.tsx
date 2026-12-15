import { MaterialIcon } from "../common/MaterialIcon";

interface MentorFilterSidebarProps {
  skills: string[];
  availability: string[];
  selectedSkill?: string;
  onSelectSkill?: (skill: string) => void;
  onClearAll?: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export function MentorFilterSidebar({
  skills,
  availability,
  selectedSkill,
  onSelectSkill,
  onClearAll,
  searchQuery = "",
  onSearchChange,
}: MentorFilterSidebarProps) {
  return (
    <aside className="w-full md:w-64 flex-shrink-0 flex flex-col gap-6">
      <div className="relative w-full mb-2">
        <MaterialIcon
          icon="search"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search mentors, skills..."
          className="w-full h-12 pl-10 pr-4 bg-surface-container-lowest border border-outline-variant rounded-full text-body-md font-body-md focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-sm"
        />
      </div>

      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-headline-sm font-headline-sm text-on-surface">
            Filters
          </h2>
          <button
            type="button"
            onClick={onClearAll}
            className="text-primary text-label-sm font-label-sm hover:underline"
          >
            Clear all
          </button>
        </div>

        <div className="mb-6 border-t border-outline-variant pt-4">
          <h3 className="text-label-md font-label-md text-on-surface mb-3 flex items-center justify-between">
            <span>Skills</span>
            <MaterialIcon icon="expand_less" className="text-[20px]" />
          </h3>

          <div className="flex flex-col gap-2">
            {skills.map((skill) => {
              const isChecked = selectedSkill === skill;
              return (
                <label
                  key={skill}
                  onClick={() => onSelectSkill?.(isChecked ? "" : skill)}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div
                    className={[
                      "w-5 h-5 rounded border border-outline-variant flex items-center justify-center transition-colors",
                      isChecked ? "bg-primary border-primary" : "",
                    ].join(" ")}
                  >
                    {isChecked && (
                      <MaterialIcon
                        icon="check"
                        className="text-on-primary text-[16px] font-bold"
                      />
                    )}
                  </div>
                  <span
                    className={`text-body-sm font-body-sm ${isChecked ? "text-primary font-medium" : "text-on-surface-variant"}`}
                  >
                    {skill}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="mb-6 border-t border-outline-variant pt-4">
          <h3 className="text-label-md font-label-md text-on-surface mb-3 flex items-center justify-between cursor-pointer">
            <span>Availability</span>
            <MaterialIcon icon="expand_less" className="text-[20px]" />
          </h3>

          <div className="flex flex-col gap-2">
            {availability.map((slot, index) => (
              <label
                key={slot}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  className={[
                    "w-5 h-5 rounded-full border border-outline-variant flex items-center justify-center transition-colors",
                    index === 1 ? "border-2 border-primary" : "",
                  ].join(" ")}
                >
                  {index === 1 && (
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </div>
                <span className="text-body-sm font-body-sm text-on-surface-variant">
                  {slot}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="mb-6 border-t border-outline-variant pt-4">
          <h3 className="text-label-md font-label-md text-on-surface mb-3 flex items-center justify-between cursor-pointer">
            <span>Rating</span>
            <MaterialIcon icon="expand_more" className="text-[20px]" />
          </h3>
        </div>

        <div className="border-t border-outline-variant pt-4">
          <h3 className="text-label-md font-label-md text-on-surface mb-3 flex items-center justify-between cursor-pointer">
            <span>Price Range (Hourly)</span>
            <MaterialIcon icon="expand_more" className="text-[20px]" />
          </h3>
        </div>
      </div>
    </aside>
  );
}
