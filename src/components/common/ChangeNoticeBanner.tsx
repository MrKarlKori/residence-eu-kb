import { AlertTriangle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getLocalized } from '../../i18n';
import type { LocalizedText } from '../../types/content';

interface ChangeNoticeBannerProps {
  notice: LocalizedText;
}

export function ChangeNoticeBanner({ notice }: ChangeNoticeBannerProps) {
  const { t, i18n } = useTranslation('common');

  return (
    <div
      role="note"
      className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50/90 p-3.5 text-sm text-amber-950"
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="font-semibold text-amber-900">{t('labels.change2025Notice')}</p>
        <p className="leading-relaxed text-amber-900/90">{getLocalized(notice, i18n.language)}</p>
      </div>
    </div>
  );
}
