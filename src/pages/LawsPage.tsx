import { CheckCircle2, Languages, Scale } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChangeNoticeBanner } from '../components/common/ChangeNoticeBanner';
import { CommunityNoteCard } from '../components/common/CommunityNoteCard';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';
import { SectionHeader } from '../components/common/SectionHeader';
import { SourceBadge } from '../components/common/SourceBadge';
import { eligibilityCriteria, lawArticles } from '../data/laws';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getLocalized } from '../i18n';
import type { LawTagId } from '../types/content';

export function LawsPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const [selectedTag, setSelectedTag] = useState<'all' | LawTagId>('all');
  // By default each law displays original Polish statutory text ('pl'); users can toggle to 'local'
  const [lawTextLang, setLawTextLang] = useState<Record<string, 'pl' | 'local'>>({});
  const targetId = useDeepLinkTarget(selectedTag);

  useEffect(() => {
    if (targetId) {
      setSelectedTag('all');
    }
  }, [targetId]);

  const tagSet = new Set<LawTagId>();
  lawArticles.forEach((item) => item.tags.forEach((tag) => tagSet.add(tag)));
  const allTags = Array.from(tagSet);

  const filteredLaws =
    selectedTag === 'all'
      ? lawArticles
      : lawArticles.filter((law) => law.tags.includes(selectedTag));

  const allAreLocal = lawArticles.every((law) => lawTextLang[law.id] === 'local');

  const toggleSingleLaw = (id: string) => {
    setLawTextLang((prev) => ({
      ...prev,
      [id]: prev[id] === 'local' ? 'pl' : 'local',
    }));
  };

  const toggleAllLaws = () => {
    const nextMode: 'pl' | 'local' = allAreLocal ? 'pl' : 'local';
    const nextMap: Record<string, 'pl' | 'local'> = {};
    for (const law of lawArticles) {
      nextMap[law.id] = nextMode;
    }
    setLawTextLang(nextMap);
  };

  const jumpToLaw = (lawId: string) => {
    setSelectedTag('all');
    window.setTimeout(() => {
      const el = document.getElementById(lawId);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 0);
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('pages:laws.title')}
        subtitle={t('pages:laws.subtitle')}
        icon={<Scale className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Top Eligibility Criteria Bullet List */}
      <section
        id="laws-criteria"
        className={`scroll-mt-32 rounded-2xl border bg-white p-5 shadow-2xs sm:p-6 md:scroll-mt-24 ${
          targetId === 'laws-criteria'
            ? 'border-indigo-400 ring-2 ring-indigo-100'
            : 'border-indigo-200/80'
        }`}
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <CheckCircle2 className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              <span>{t('pages:laws.criteriaHeading')}</span>
            </h2>
            <p className="mt-1 text-sm text-slate-600">{t('pages:laws.criteriaSubtitle')}</p>
          </div>
          <CopyAnchorButton routePath="/laws" anchorId="laws-criteria" />
        </div>

        <ul className="list-disc space-y-3 pl-5 text-sm text-slate-800 marker:text-indigo-500">
          {eligibilityCriteria.map((criterion) => (
            <li key={criterion.id} className="leading-relaxed">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-bold text-slate-900">
                  {getLocalized(criterion.title, i18n.language)}
                </span>
                {criterion.linkedLawId ? (
                  <button
                    type="button"
                    onClick={() => jumpToLaw(criterion.linkedLawId!)}
                    className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-700 ring-1 ring-indigo-200/70 transition hover:bg-indigo-100"
                  >
                    {criterion.articleRef}
                  </button>
                ) : (
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
                    {criterion.articleRef}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-slate-600">
                {getLocalized(criterion.details, i18n.language)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Statutory Articles Section */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-slate-900">{t('pages:laws.articlesHeading')}</h2>

        {/* Tag Filters + Global PL/RU Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('pages:laws.filterAll')}>
            <button
              type="button"
              aria-pressed={selectedTag === 'all'}
              onClick={() => setSelectedTag('all')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedTag === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
              }`}
            >
              {t('pages:laws.filterAll')}
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={selectedTag === tag}
                onClick={() => setSelectedTag(tag)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  selectedTag === tag
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {t(`pages:laws.tags.${tag}`)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleAllLaws}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 transition hover:bg-indigo-100"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            {allAreLocal
              ? t('common:labels.toggleAllLawsToPl')
              : t('common:labels.toggleAllLawsToRu')}
          </button>
        </div>

        {/* Law Cards */}
        <div className="space-y-5">
          {filteredLaws.map((law) => {
            const isHighlighted = targetId === law.id;
            const mode = lawTextLang[law.id] ?? 'pl';
            const showPolish = mode === 'pl';

            return (
              <article
                key={law.id}
                id={law.id}
                className={`scroll-mt-32 space-y-4 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
                  isHighlighted ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="inline-block rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
                      {law.articleCode}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      {getLocalized(law.title, i18n.language)}
                    </h3>
                  </div>
                  <CopyAnchorButton routePath="/laws" anchorId={law.id} />
                </div>

                {law.changeNotice && <ChangeNoticeBanner notice={law.changeNotice} />}

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {t('common:labels.officialSummary')}
                      </h4>
                      <div
                        className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 text-[11px] font-semibold"
                        role="group"
                        aria-label={t('common:labels.officialSummary')}
                      >
                        <button
                          type="button"
                          aria-pressed={showPolish}
                          onClick={() => {
                            if (!showPolish) toggleSingleLaw(law.id);
                          }}
                          className={`rounded px-2 py-0.5 transition ${
                            showPolish
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {t('common:labels.lawOriginalPl')}
                        </button>
                        <button
                          type="button"
                          aria-pressed={!showPolish}
                          onClick={() => {
                            if (showPolish) toggleSingleLaw(law.id);
                          }}
                          className={`rounded px-2 py-0.5 transition ${
                            !showPolish
                              ? 'bg-indigo-600 text-white'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {t('common:labels.lawTranslated')}
                        </button>
                      </div>
                    </div>
                    <p
                      lang={showPolish ? 'pl' : i18n.language.split('-')[0]}
                      className={`text-sm leading-relaxed ${
                        showPolish ? 'text-slate-800 italic' : 'text-slate-700'
                      }`}
                    >
                      {showPolish
                        ? law.polishOriginalText
                        : getLocalized(law.officialSummary, i18n.language)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-4">
                    <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      {t('common:labels.humanExplanation')}
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-800">
                      {getLocalized(law.humanExplanation, i18n.language)}
                    </p>
                  </div>
                </div>

                {law.communityNotes.length > 0 && (
                  <div className="space-y-2">
                    {law.communityNotes.map((note) => (
                      <CommunityNoteCard key={note.id} note={note} />
                    ))}
                  </div>
                )}

                <SourceBadge verifiedAt={law.verifiedAt} sources={law.officialSources} />
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
