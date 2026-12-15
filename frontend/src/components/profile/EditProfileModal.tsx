import { useState, useEffect } from "react";
import { MaterialIcon } from "../common/MaterialIcon";
import { usersApi } from "../../api/users";
import { skillsApi } from "../../api/skills";
import { useAuth } from "../../context/AuthContext";
import type { UpdateProfileRequest } from "../../types/user";
import type { Skill } from "../../types/skill";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  initialTab?: "profile" | "skills";
}

export function EditProfileModal({
  isOpen,
  onClose,
  onSuccess,
  initialTab = "profile",
}: EditProfileModalProps) {
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState<UpdateProfileRequest>({
    username: "",
    bio: "",
    title: "",
    location: "",
    timezone: "",
    avatarUrl: "",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Skill management state
  const [availableSkills, setAvailableSkills] = useState<Skill[]>([]);
  const [skillsTab, setSkillsTab] = useState<"profile" | "skills">(initialTab);

  // Pre-fill form from current user
  useEffect(() => {
    if (user && isOpen) {
      setForm({
        username: user.username ?? "",
        bio: user.bio ?? "",
        title: user.title ?? "",
        location: user.location ?? "",
        timezone: user.timezone ?? "",
        avatarUrl: user.avatarUrl ?? "",
      });
      setError(null);
      setSuccess(false);
      setSkillsTab(initialTab);
    }
  }, [user, isOpen, initialTab]);

  // Fetch available skills for the skills tab
  useEffect(() => {
    if (isOpen && skillsTab === "skills") {
      skillsApi
        .getSkills()
        .then(setAvailableSkills)
        .catch(() => {});
    }
  }, [isOpen, skillsTab]);

  if (!isOpen) return null;

  function handleChange(field: keyof UpdateProfileRequest, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    try {
      await usersApi.updateProfile(form);
      await refreshUser();
      setSuccess(true);
      setTimeout(() => {
        onSuccess?.();
        handleClose();
      }, 800);
    } catch (err: any) {
      setError(err?.message || "Failed to save profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  function handleClose() {
    setError(null);
    setSuccess(false);
    setSkillsTab("profile");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 p-6 border-b border-outline-variant">
          <h2 className="text-headline-sm font-headline-sm text-on-surface">
            Edit Profile
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors"
            aria-label="Close"
          >
            <MaterialIcon icon="close" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-outline-variant px-6">
          {(["profile", "skills"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSkillsTab(tab)}
              className={`px-4 py-3 text-label-md font-label-md border-b-2 transition-colors capitalize ${
                skillsTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {tab === "profile" ? "Profile Info" : "Skills"}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">
          {skillsTab === "profile" ? (
            <form
              id="edit-profile-form"
              onSubmit={handleSave}
              className="flex flex-col gap-4"
            >
              {/* Avatar URL */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Avatar URL
                </label>
                {form.avatarUrl && (
                  <img
                    src={form.avatarUrl}
                    alt="Avatar preview"
                    className="w-16 h-16 rounded-full object-cover border border-outline-variant mb-2"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                )}
                <input
                  type="url"
                  value={form.avatarUrl ?? ""}
                  onChange={(e) => handleChange("avatarUrl", e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  value={form.username ?? ""}
                  onChange={(e) => handleChange("username", e.target.value)}
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Professional Title
                </label>
                <input
                  type="text"
                  value={form.title ?? ""}
                  onChange={(e) => handleChange("title", e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Bio
                </label>
                <textarea
                  value={form.bio ?? ""}
                  onChange={(e) => handleChange("bio", e.target.value)}
                  placeholder="Tell the community about yourself..."
                  rows={4}
                  maxLength={500}
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none transition-colors"
                />
                <p className="text-body-sm text-on-surface-variant text-right mt-0.5">
                  {(form.bio ?? "").length}/500
                </p>
              </div>

              {/* Location */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location ?? ""}
                  onChange={(e) => handleChange("location", e.target.value)}
                  placeholder="e.g. Berlin, Germany"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>

              {/* Timezone */}
              <div>
                <label className="block text-label-md font-label-md text-on-surface mb-1.5">
                  Timezone
                </label>
                <input
                  type="text"
                  value={form.timezone ?? ""}
                  onChange={(e) => handleChange("timezone", e.target.value)}
                  placeholder="e.g. Europe/Berlin"
                  className="w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                />
              </div>
            </form>
          ) : (
            <SkillsEditor availableSkills={availableSkills} />
          )}
        </div>

        {/* Footer */}
        {error && (
          <div className="px-6 pb-2">
            <div className="rounded-lg bg-error/10 border border-error/30 px-4 py-3 text-body-sm text-error">
              {error}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 p-6 border-t border-outline-variant">
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2.5 rounded-lg border border-outline-variant text-on-surface font-label-md hover:bg-surface-container-low transition-colors"
          >
            Cancel
          </button>
          {skillsTab === "profile" && (
            <button
              type="submit"
              form="edit-profile-form"
              disabled={isSaving}
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary font-label-md hover:bg-primary/90 transition-colors disabled:opacity-50 inline-flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <MaterialIcon
                    icon="progress_activity"
                    className="text-[18px] animate-spin"
                  />
                  Saving…
                </>
              ) : success ? (
                <>
                  <MaterialIcon icon="check" className="text-[18px]" />
                  Saved!
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Skills sub-editor ───────────────────────────────────────────────────────

interface SkillsEditorProps {
  availableSkills: Skill[];
}

function SkillsEditor({ availableSkills }: SkillsEditorProps) {
  const { user } = useAuth();
  const [teachingSkills, setTeachingSkills] = useState(
    user?.teachingSkills ?? [],
  );
  const [learningSkills, setLearningSkills] = useState(
    user?.learningSkills ?? [],
  );
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [intent, setIntent] = useState<"teach" | "learn">("teach");
  const [level, setLevel] = useState<"Beginner" | "Advanced" | "Expert">(
    "Beginner",
  );
  const [isAdding, setIsAdding] = useState(false);
  const [isRemoving, setIsRemoving] = useState<number | null>(null);

  async function handleAdd() {
    if (!selectedSkillId || !user) return;
    setIsAdding(true);
    try {
      await skillsApi.addUserSkill({
        userId: user.id,
        skillId: Number(selectedSkillId),
        intent: intent === "teach" ? "teach" : "learn",
        level,
      });
      // Refresh from auth or re-fetch
      const updated = await skillsApi.getUserSkills();
      const teaching = updated.filter((s) => s.intent === "teach");
      const learning = updated.filter((s) => s.intent === "learn");
      setTeachingSkills(teaching as any);
      setLearningSkills(learning as any);
    } catch {
      // silently fail
    } finally {
      setIsAdding(false);
    }
  }

  async function handleRemove(id: number) {
    setIsRemoving(id);
    try {
      await skillsApi.deleteUserSkill(id);
      setTeachingSkills((prev) => prev.filter((s: any) => s.id !== id));
      setLearningSkills((prev) => prev.filter((s: any) => s.id !== id));
    } catch {
      // silently fail
    } finally {
      setIsRemoving(null);
    }
  }

  const allMySkillIds = new Set([
    ...teachingSkills.map((s: any) => s.skillId),
    ...learningSkills.map((s: any) => s.skillId),
  ]);

  return (
    <div className="flex flex-col gap-6">
      {/* Add skill */}
      <div className="rounded-xl bg-surface-container p-4 flex flex-col gap-3">
        <p className="text-label-md font-label-md text-on-surface">
          Add a Skill
        </p>
        <div className="grid grid-cols-2 gap-2">
          <select
            value={intent}
            onChange={(e) => setIntent(e.target.value as any)}
            className="rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface outline-none focus:border-primary"
          >
            <option value="teach">Teaching</option>
            <option value="learn">Learning</option>
          </select>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as any)}
            className="rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface outline-none focus:border-primary"
          >
            <option value="Beginner">Beginner</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
        </div>
        <select
          value={selectedSkillId}
          onChange={(e) => setSelectedSkillId(e.target.value)}
          className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-sm text-on-surface outline-none focus:border-primary"
        >
          <option value="">Select a skill…</option>
          {availableSkills
            .filter((s) => !allMySkillIds.has(s.id))
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
        </select>
        <button
          type="button"
          disabled={!selectedSkillId || isAdding}
          onClick={handleAdd}
          className="w-full rounded-lg bg-primary text-on-primary py-2.5 text-label-md font-label-md hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {isAdding ? "Adding…" : "Add Skill"}
        </button>
      </div>

      {/* Teaching skills */}
      <SkillList
        title="Teaching"
        skills={teachingSkills}
        onRemove={handleRemove}
        removingId={isRemoving}
      />

      {/* Learning skills */}
      <SkillList
        title="Learning"
        skills={learningSkills}
        onRemove={handleRemove}
        removingId={isRemoving}
      />
    </div>
  );
}

function SkillList({
  title,
  skills,
  onRemove,
  removingId,
}: {
  title: string;
  skills: any[];
  onRemove: (id: number) => void;
  removingId: number | null;
}) {
  return (
    <div>
      <p className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider mb-2">
        {title}
      </p>
      {skills.length === 0 ? (
        <p className="text-body-sm text-on-surface-variant italic">
          None added yet.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {skills.map((s: any) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-lg border border-outline-variant bg-surface px-3 py-2"
            >
              <div>
                <span className="text-label-md font-label-md text-on-surface">
                  {s.name ?? `Skill #${s.skillId}`}
                </span>
                {s.level && (
                  <span className="ml-2 text-body-sm text-on-surface-variant">
                    · {s.level}
                  </span>
                )}
              </div>
              <button
                type="button"
                disabled={removingId === s.id}
                onClick={() => onRemove(s.id)}
                className="text-on-surface-variant hover:text-error transition-colors disabled:opacity-40"
                aria-label={`Remove ${s.name}`}
              >
                <MaterialIcon icon="close" className="text-[20px]" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
