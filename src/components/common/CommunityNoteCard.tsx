import { MessageSquareText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getLocalized } from '../../i18n';
import type { CommunityNote } from '../../types/content';

interface CommunityNoteCardProps {
  note: CommunityNote;
}

export function CommunityNoteCard({ note }: CommunityNoteCardProps) {
  const { t, i18n } = useTranslation('common');

  return (
    <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-3.5 text-sm">
      <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-indigo-800">
        <span className="inline-flex items-center gap-1.5">
          <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
          {t('labels.communityPractice')}
        </span>
        <span className="rounded bg-white/80 px-1.5 py-0.5 text-indigo-700 ring-1 ring-indigo-200/70">
          {getLocalized(note.period, i18n.language)}
        </span>
        {note.voivodeship && (
          <span className="rounded bg-white/80 px-1.5 py-0.5 text-slate-700 ring-1 ring-slate-200">
            {t(`labels.voivodeships.${note.voivodeship}`)}
          </span>
        )}
      </div>
      <p className="leading-relaxed text-slate-700">{getLocalized(note.summary, i18n.language)}</p>
    </div>
  );
}
