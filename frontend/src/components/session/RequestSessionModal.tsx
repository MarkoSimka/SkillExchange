import { useState, useEffect, type FormEvent } from "react";
import { mentorsApi } from "../../api/mentors";
import { skillsApi } from "../../api/skills";
import type { Mentor } from "../../types/mentor";
import type { Skill } from "../../types/skill";
import type { CreateSessionRequest } from "../../types/session";

interface RequestSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CreateSessionRequest) => Promise<void>;
  initialMentorId?: number;
  initialSkillId?: number;
}

export function RequestSessionModal({
  isOpen,
  onClose,
  onSubmit,
  initialMentorId,
  initialSkillId,
}: RequestSessionModalProps) {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [mentorId, setMentorId] = useState<number | "">("");
  const [skillId, setSkillId] = useState<number | "">("");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [duration, setDuration] = useState(60);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    Promise.all([mentorsApi.getMentors({ limit: 50 }), skillsApi.getSkills()])
      .then(([mentorsRes, skillsRes]) => {
        const fetchedMentors = mentorsRes.mentors ?? [];
        const fetchedSkills = skillsRes ?? [];
        setMentors(fetchedMentors);
        setSkills(fetchedSkills);

        const chosenMentorId =
          initialMentorId ??
          (fetchedMentors.length ? fetchedMentors[0].id : "");
        setMentorId(chosenMentorId);

        // Find skills taught by the chosen mentor if available
        const selectedMentor = fetchedMentors.find(
          (m) => m.id === chosenMentorId,
        );
        if (
          selectedMentor &&
          selectedMentor.teachSkills &&
          selectedMentor.teachSkills.length > 0
        ) {
          const matchingSkill =
            initialSkillId &&
            selectedMentor.teachSkills.some((s) => s.skillId === initialSkillId)
              ? initialSkillId
              : selectedMentor.teachSkills[0].skillId;
          setSkillId(matchingSkill);
        } else if (fetchedSkills.length) {
          setSkillId(initialSkillId ?? fetchedSkills[0].id);
        }
      })
      .catch(() => {});
  }, [isOpen, initialMentorId, initialSkillId]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!mentorId || !skillId || !title || !date) {
      setError("Please fill in all required fields.");
      return;
    }

    const scheduledAt = new Date(`${date}T${time}:00`).toISOString();

    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        mentorId: Number(mentorId),
        skillId: Number(skillId),
        title,
        notes,
        scheduledAt,
        duration: Number(duration),
      });
      onClose();
    } catch (err: any) {
      setError(err?.message || "Failed to request session.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-outline-variant bg-surface-container-lowest p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-headline-sm font-headline-sm text-on-surface">
            Request a Session
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-lg border border-error/30 bg-error/10 p-3 text-body-sm text-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-label-md font-label-md text-on-surface mb-1">
              Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Architecture review or React deep-dive"
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1">
                Mentor
              </label>
              <select
                value={mentorId}
                onChange={(e) => {
                  const newId = Number(e.target.value);
                  setMentorId(newId);
                  const selM = mentors.find((m) => m.id === newId);
                  if (selM && selM.teachSkills && selM.teachSkills.length > 0) {
                    setSkillId(selM.teachSkills[0].skillId);
                  }
                }}
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                {mentors.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.username}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1">
                Skill
              </label>
              <select
                value={skillId}
                onChange={(e) => setSkillId(Number(e.target.value))}
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                {(() => {
                  const selM = mentors.find((m) => m.id === Number(mentorId));
                  if (selM && selM.teachSkills && selM.teachSkills.length > 0) {
                    return selM.teachSkills.map((s) => (
                      <option key={s.skillId} value={s.skillId}>
                        {s.skillName} ({s.level})
                      </option>
                    ));
                  }
                  return skills.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ));
                })()}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1">
                Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              ></input>
            </div>

            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1">
                Time
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-label-md font-label-md text-on-surface mb-1">
                Duration (min)
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
              >
                <option value={30}>30 min</option>
                <option value={45}>45 min</option>
                <option value={60}>60 min</option>
                <option value={90}>90 min</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-label-md font-label-md text-on-surface mb-1">
              Notes (optional)
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What would you like to focus on?"
              className="w-full rounded-lg border border-outline-variant bg-surface px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-outline-variant px-4 py-2 text-label-md text-on-surface hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-primary px-5 py-2 text-label-md text-on-primary hover:bg-primary/90 disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Send Request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
