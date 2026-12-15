import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AVAILABLE_LANGUAGES = ['ru', 'en'] as const;

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation('common');
  const current = i18n.language.split('-')[0];

  return (
    <div
      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5"
      role="group"
      aria-label={t('language.label')}
    >
      <Globe className="ml-1.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
      {AVAILABLE_LANGUAGES.map((lng) => {
        const active = current === lng;
        return (
          <button
            key={lng}
            type="button"
            onClick={() => void i18n.changeLanguage(lng)}
            aria-pressed={active}
            className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
              active
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            {t(`language.${lng}`)}
          </button>
        );
      })}
    </div>
  );
}
