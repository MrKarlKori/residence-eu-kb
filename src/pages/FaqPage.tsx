import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChangeNoticeBanner } from '../components/common/ChangeNoticeBanner';
import { CommunityNoteCard } from '../components/common/CommunityNoteCard';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';
import { SectionHeader } from '../components/common/SectionHeader';
import { SourceBadge } from '../components/common/SourceBadge';
import { faqItems } from '../data/faq';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getAllLocalizedValues, getLocalized } from '../i18n';
import type { FaqCategory, FaqItem } from '../types/content';

const categories: Array<'all' | FaqCategory> = [
  'all',
  'eligibility',
  'income',
  'language',
  'mos',
  'urzad',
  'postDecision',
];

type FaqScope = 'all' | 'common' | 'cornerCases';

export function FaqPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const [selectedScope, setSelectedScope] = useState<FaqScope>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | FaqCategory>('all');
  const [filterText, setFilterText] = useState('');
  const targetId = useDeepLinkTarget(`${selectedScope}|${selectedCategory}|${filterText}`);

  const matchedTarget =
    targetId && faqItems.some((item) => item.id === targetId) ? targetId : null;

  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    if (matchedTarget) return { [matchedTarget]: true };
    return { [faqItems[0].id]: true };
  });

  useEffect(() => {
    if (!matchedTarget) return;
    setSelectedScope('all');
    setSelectedCategory('all');
    setFilterText('');
    setOpenIds((prev) => ({ ...prev, [matchedTarget]: true }));
  }, [matchedTarget]);

  const totalCommonCount = faqItems.filter((item) => !item.isCornerCase).length;
  const totalCornerCount = faqItems.filter((item) => Boolean(item.isCornerCase)).length;

  const q = filterText.trim().toLowerCase();
  const filteredItems = faqItems.filter((item) => {
    if (selectedScope === 'common' && item.isCornerCase) return false;
    if (selectedScope === 'cornerCases' && !item.isCornerCase) return false;
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (!q) return true;
    const notes = item.communityNotes.map((n) => getAllLocalizedValues(n.summary)).join(' ');
    const combined =
      `${getAllLocalizedValues(item.question)} ${getAllLocalizedValues(item.answer)} ${notes}`.toLowerCase();
    return combined.includes(q);
  });

  const commonItems = filteredItems.filter((item) => !item.isCornerCase);
  const cornerCaseItems = filteredItems.filter((item) => Boolean(item.isCornerCase));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderFaqCard = (item: FaqItem) => {
    const isOpen = Boolean(openIds[item.id]);
    const isHighlighted = matchedTarget === item.id;
    const panelId = `faq-panel-${item.id}`;
    return (
      <article
        key={item.id}
        id={item.id}
        className={`scroll-mt-32 overflow-hidden rounded-2xl border bg-white shadow-2xs transition md:scroll-mt-24 ${
          isHighlighted
            ? 'border-indigo-400 ring-2 ring-indigo-100'
            : item.isCornerCase
              ? 'border-amber-200/80'
              : 'border-slate-200'
        }`}
      >
        <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleItem(item.id)}
            className="flex flex-1 items-center justify-between gap-3 text-left"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                  {t(`pages:faq.categories.${item.category}`)}
                </span>
                {item.isCornerCase && (
                  <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {t('pages:faq.cornerCaseBadge')}
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {getLocalized(item.question, i18n.language)}
              </h3>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                isOpen ? 'rotate-180 text-indigo-600' : ''
              }`}
              aria-hidden="true"
            />
          </button>
          <CopyAnchorButton routePath="/faq" anchorId={item.id} />
        </div>

        {isOpen && (
          <div
            id={panelId}
            className="space-y-4 border-t border-slate-100 bg-slate-50/40 px-4 py-4 sm:px-5"
          >
            {item.changeNotice && <ChangeNoticeBanner notice={item.changeNotice} />}
            <p className="text-sm leading-relaxed text-slate-700">
              {getLocalized(item.answer, i18n.language)}
            </p>
            {item.communityNotes.map((note) => (
              <CommunityNoteCard key={note.id} note={note} />
            ))}
            <SourceBadge verifiedAt={item.verifiedAt} sources={item.officialSources} />
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title={t('pages:faq.title')}
        subtitle={t('pages:faq.subtitle')}
        icon={<HelpCircle className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Search, Scope Tabs & Category Filter */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={t('pages:faq.filterPlaceholder')}
              aria-label={t('pages:faq.filterPlaceholder')}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
            />
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-2xs"
            role="group"
            aria-label={t('pages:faq.scopeAll')}
          >
            {(
              [
                ['all', t('pages:faq.scopeAll'), faqItems.length],
                ['common', t('pages:faq.scopeCommon'), totalCommonCount],
                ['cornerCases', t('pages:faq.scopeCornerCases'), totalCornerCount],
              ] as const
            ).map(([scope, label, count]) => {
              const active = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedScope(scope)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? scope === 'cornerCases'
                        ? 'bg-amber-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {scope === 'cornerCases' && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                  {label}
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t('pages:faq.categories.all')}>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {t(`pages:faq.categories.${cat}`)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion Sections */}
      {filteredItems.length === 0 ? (
        <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          {t('pages:faq.empty')}
        </p>
      ) : (
        <div className="space-y-8">
          {commonItems.length > 0 && (
            <section id="faq-common" className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {t('pages:faq.mainSectionTitle')}{' '}
                    <span className="text-sm font-semibold text-slate-400">
                      ({commonItems.length})
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500">{t('pages:faq.mainSectionSubtitle')}</p>
                </div>
              </div>
              <div className="space-y-3">{commonItems.map(renderFaqCard)}</div>
            </section>
          )}

          {cornerCaseItems.length > 0 && (
            <section id="faq-corner-cases" className="space-y-3 scroll-mt-24">
              <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                <div className="flex items-start gap-2.5">
                  <Sparkles
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-lg font-bold text-amber-950">
                      {t('pages:faq.cornerCasesTitle')}{' '}
                      <span className="text-sm font-semibold text-amber-700">
                        ({cornerCaseItems.length})
                      </span>
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-amber-900/80">
                      {t('pages:faq.cornerCasesSubtitle')}
                    </p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">{cornerCaseItems.map(renderFaqCard)}</div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
