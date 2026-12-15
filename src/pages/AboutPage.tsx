import {
  BookOpen,
  Compass,
  ExternalLink,
  Info,
  MessageCircle,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionHeader } from '../components/common/SectionHeader';
import { aboutSources, usefulResources } from '../data/about';
import { getLocalized } from '../i18n';
import type { AboutResourceItem } from '../types/content';

export function AboutPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);

  const communitySources = aboutSources.filter((item) => item.group === 'community');
  const legislationSources = aboutSources.filter((item) => item.group === 'legislation');
  const officialPortals = aboutSources.filter((item) => item.group === 'officialPortals');

  const renderLinkCard = (item: AboutResourceItem, highlight = false) => (
    <a
      key={item.id}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col justify-between rounded-xl border p-4 transition hover:shadow-xs ${
        highlight
          ? 'border-indigo-200 bg-indigo-50/50 hover:border-indigo-300 hover:bg-indigo-50/80'
          : 'border-slate-200 bg-white hover:border-indigo-300'
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-700">
            {getLocalized(item.title, i18n.language)}
          </h3>
          <ExternalLink
            className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-indigo-600"
            aria-hidden="true"
          />
        </div>
        <p className="text-xs leading-relaxed text-slate-600">
          {getLocalized(item.description, i18n.language)}
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 pt-1">
        {item.badge && (
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
              highlight
                ? 'bg-indigo-100 text-indigo-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {getLocalized(item.badge, i18n.language)}
          </span>
        )}
        <span className="truncate font-mono text-[11px] text-slate-400 group-hover:text-indigo-600">
          {item.url.replace(/^https?:\/\//, '')}
        </span>
      </div>
    </a>
  );

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('pages:about.title')}
        subtitle={t('pages:about.subtitle')}
        icon={<Info className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Overview & Principles */}
      <section className="space-y-4 rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-2xs sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">{t('pages:about.overviewTitle')}</h2>
        <p className="text-sm leading-relaxed text-slate-700">{t('pages:about.overviewText')}</p>

        <div className="grid gap-3 pt-1 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{t('pages:about.principles.freshTitle')}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {t('pages:about.principles.freshDesc')}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('pages:about.principles.privacyTitle')}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {t('pages:about.principles.privacyDesc')}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>{t('pages:about.principles.disclaimerTitle')}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {t('pages:about.principles.disclaimerDesc')}
            </p>
          </div>
        </div>
      </section>

      {/* Used Sources */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t('pages:about.sourcesTitle')}</h2>
          <p className="mt-1 text-sm text-slate-600">{t('pages:about.sourcesSubtitle')}</p>
        </div>

        {/* Community Source */}
        <div className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t('pages:about.groupCommunity')}</span>
          </h3>
          <div className="grid gap-3">
            {communitySources.map((item) => renderLinkCard(item, true))}
          </div>
        </div>

        {/* Legislation */}
        <div className="space-y-2.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>{t('pages:about.groupLegislation')}</span>
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {legislationSources.map((item) => renderLinkCard(item))}
          </div>
        </div>

        {/* Official Portals & Voivodeships */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {t('pages:about.groupOfficialPortals')}
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {officialPortals.map((item) => renderLinkCard(item))}
          </div>
        </div>
      </section>

      {/* Useful Official Resources */}
      <section className="space-y-4">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Compass className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            <span>{t('pages:about.resourcesTitle')}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t('pages:about.resourcesSubtitle')}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {usefulResources.map((item) => renderLinkCard(item))}
        </div>
      </section>
    </div>
  );
}
