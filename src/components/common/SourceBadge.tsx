import { CalendarCheck, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getLocalized } from '../../i18n';
import type { OfficialSource } from '../../types/content';

interface SourceBadgeProps {
  verifiedAt: string;
  sources: OfficialSource[];
}

export function SourceBadge({ verifiedAt, sources }: SourceBadgeProps) {
  const { t, i18n } = useTranslation('common');

  return (
    <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-800 ring-1 ring-emerald-200">
        <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {t('labels.verifiedAt', { date: verifiedAt })}
      </span>
      {sources.map((src, idx) => {
        const label = getLocalized(src.label, i18n.language);
        return (
          <a
            key={`${src.url}-${idx}`}
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
          >
            <span>{label}</span>
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
