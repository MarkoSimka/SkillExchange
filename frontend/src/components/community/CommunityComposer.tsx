import { useState } from 'react';
import { MaterialIcon } from '../common/MaterialIcon';

interface CommunityComposerProps {
  avatarUrl: string;
  avatarAlt: string;
  onPost?: (content: string) => void;
}

export function CommunityComposer({ avatarUrl, avatarAlt, onPost }: CommunityComposerProps) {
  const [message, setMessage] = useState('');

  function handlePost() {
    const trimmed = message.trim();
    if (!trimmed) return;
    onPost?.(trimmed);
    setMessage('');
  }

  return (
    <section className="rounded-xl border border-outline-variant bg-surface-container-lowest p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <img src={avatarUrl} alt={avatarAlt} className="h-10 w-10 flex-shrink-0 rounded-full object-cover" />
        <textarea
          value={message}
          rows={2}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Share an insight, ask a question, or celebrate a win..."
          className="w-full resize-none rounded-lg border border-outline-variant bg-surface p-3 text-body-md font-body-md text-on-surface outline-none transition-colors placeholder:text-outline hover:bg-surface-container-low focus:border-primary focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary"
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pl-0 sm:pl-14">
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Add media" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-label-md font-label-md text-on-surface-variant hover:bg-surface-container">
            <MaterialIcon icon="image" className="text-[20px] text-secondary" />
            <span>Media</span>
          </button>
          <button type="button" aria-label="Add milestone" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-label-md font-label-md text-on-surface-variant hover:bg-surface-container">
            <MaterialIcon icon="celebration" className="text-[20px] text-tertiary" />
            <span>Milestone</span>
          </button>
        </div>
        <button type="button" onClick={handlePost} disabled={!message.trim()} className="h-10 rounded-lg bg-primary px-6 text-label-md font-label-md text-on-primary shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-45">
          Post
        </button>
      </div>
    </section>
  );
}