import {
  AlertCircle,
  BookOpen,
  CalendarCheck,
  Check,
  Copy,
  FileText,
  Info,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { SectionHeader } from '../components/common/SectionHeader';
import { documentTemplates, glossaryTerms } from '../data/glossary';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getAllLocalizedValues, getLocalized } from '../i18n';
import type { TemplateCategory } from '../types/content';
import { copyToClipboard } from '../utils/clipboard';

const templateCategories: Array<'all' | TemplateCategory> = [
  'all',
  'filing',
  'updates',
  'delays',
  'postDecisionAndUsc',
];

export function GlossaryPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'glossary' | 'templates'>(() => {
    const tabParam = new URLSearchParams(location.search).get('tab');
    if (tabParam === 'templates' || location.hash === '#templates') return 'templates';
    return 'glossary';
  });
  const [filterText, setFilterText] = useState('');
  const [templateCategory, setTemplateCategory] = useState<'all' | TemplateCategory>('all');
  const [templateFilterText, setTemplateFilterText] = useState('');
  const [copyFeedback, setCopyFeedback] = useState<{
    id: string;
    status: 'copied' | 'error';
  } | null>(null);
  const timerRef = useRef<number | null>(null);

  const targetId = useDeepLinkTarget(
    `${activeTab}|${filterText}|${templateCategory}|${templateFilterText}`,
  );

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tabParam = params.get('tab');
    if (tabParam === 'templates' || location.hash === '#templates') {
      setActiveTab('templates');
    } else if (tabParam === 'glossary' || location.hash.startsWith('#term-')) {
      setActiveTab('glossary');
    }
    if (targetId) {
      setFilterText('');
      setTemplateCategory('all');
      setTemplateFilterText('');
    }
  }, [location.search, location.hash, targetId]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const filteredTerms = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter((term) =>
      `${term.polishTerm} ${getAllLocalizedValues(term.translation)} ${getAllLocalizedValues(term.explanation)}`
        .toLowerCase()
        .includes(q),
    );
  }, [filterText]);

  const filteredTemplates = useMemo(() => {
    const q = templateFilterText.trim().toLowerCase();
    return documentTemplates.filter((tpl) => {
      if (templateCategory !== 'all' && tpl.category !== templateCategory) return false;
      if (!q) return true;
      const haystack = `${getAllLocalizedValues(tpl.title)} ${getAllLocalizedValues(tpl.purpose)} ${tpl.usageNote ? getAllLocalizedValues(tpl.usageNote) : ''} ${tpl.polishBody}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [templateCategory, templateFilterText]);

  const handleCopyTemplate = async (id: string, body: string) => {
    const ok = await copyToClipboard(body);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setCopyFeedback({ id, status: ok ? 'copied' : 'error' });
    timerRef.current = window.setTimeout(() => {
      setCopyFeedback(null);
      timerRef.current = null;
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title={t('pages:glossary.title')}
        subtitle={t('pages:glossary.subtitle')}
        icon={<BookOpen className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Tabs */}
      <div
        className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
        role="tablist"
        aria-label={t('pages:glossary.title')}
      >
        <button
          id="tab-glossary"
          type="button"
          role="tab"
          aria-selected={activeTab === 'glossary'}
          aria-controls="panel-glossary"
          onClick={() => setActiveTab('glossary')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'glossary'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>{t('pages:glossary.tabGlossary')}</span>
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
              activeTab === 'glossary' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {glossaryTerms.length}
          </span>
        </button>

        <button
          id="tab-templates"
          type="button"
          role="tab"
          aria-selected={activeTab === 'templates'}
          aria-controls="panel-templates"
          onClick={() => setActiveTab('templates')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'templates'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
          }`}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>{t('pages:glossary.tabTemplates')}</span>
          <span
            className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
              activeTab === 'templates' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {documentTemplates.length}
          </span>
        </button>
      </div>

      {activeTab === 'glossary' ? (
        <div
          id="panel-glossary"
          role="tabpanel"
          aria-labelledby="tab-glossary"
          className="space-y-4"
        >
          <div className="relative max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder={t('pages:glossary.filterPlaceholder')}
              aria-label={t('pages:glossary.filterPlaceholder')}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
            />
          </div>

          {filteredTerms.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              {t('pages:glossary.empty')}
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredTerms.map((term) => {
                const isHighlighted = targetId === term.id;
                return (
                  <article
                    key={term.id}
                    id={term.id}
                    className={`scroll-mt-32 space-y-2 rounded-2xl border bg-white p-5 shadow-2xs transition md:scroll-mt-24 ${
                      isHighlighted
                        ? 'border-indigo-400 ring-2 ring-indigo-100'
                        : 'border-slate-200'
                    }`}
                  >
                    <h2 className="text-base font-bold text-indigo-700">{term.polishTerm}</h2>
                    <p className="text-sm font-semibold text-slate-900">
                      {getLocalized(term.translation, i18n.language)}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {getLocalized(term.explanation, i18n.language)}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <div
          id="panel-templates"
          role="tabpanel"
          aria-labelledby="tab-templates"
          className="space-y-5"
        >
          {/* Template Search & Category Filters */}
          <div className="space-y-3">
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={templateFilterText}
                onChange={(e) => setTemplateFilterText(e.target.value)}
                placeholder={t('pages:glossary.templatesFilterPlaceholder')}
                aria-label={t('pages:glossary.templatesFilterPlaceholder')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
              />
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label={t('pages:glossary.templateCategories.all')}
            >
              {templateCategories.map((cat) => {
                const active = templateCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTemplateCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {t(`pages:glossary.templateCategories.${cat}`)}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredTemplates.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              {t('pages:glossary.templatesEmpty')}
            </p>
          ) : (
            <div className="space-y-5">
              {filteredTemplates.map((tpl) => {
                const isHighlighted = targetId === tpl.id;
                const feedback = copyFeedback?.id === tpl.id ? copyFeedback.status : null;
                return (
                  <article
                    key={tpl.id}
                    id={tpl.id}
                    className={`scroll-mt-32 space-y-3 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
                      isHighlighted
                        ? 'border-indigo-400 ring-2 ring-indigo-100'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                            {t(`pages:glossary.templateCategories.${tpl.category}`)}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800 ring-1 ring-emerald-200">
                            <CalendarCheck className="h-3 w-3" aria-hidden="true" />
                            {t('common:labels.verifiedAt', { date: tpl.verifiedAt })}
                          </span>
                        </div>
                        <h2 className="text-base font-bold text-slate-900">
                          {getLocalized(tpl.title, i18n.language)}
                        </h2>
                        <p className="text-xs text-slate-600">
                          {getLocalized(tpl.purpose, i18n.language)}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-live="polite"
                        onClick={() => void handleCopyTemplate(tpl.id, tpl.polishBody)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        {feedback === 'copied' && (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">{t('common:labels.copied')}</span>
                          </>
                        )}
                        {feedback === 'error' && (
                          <>
                            <AlertCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
                            <span className="text-rose-700">{t('common:labels.copyFailed')}</span>
                          </>
                        )}
                        {feedback === null && (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t('common:labels.copyTemplate')}</span>
                          </>
                        )}
                      </button>
                    </div>

                    {tpl.usageNote && (
                      <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
                        <span>{getLocalized(tpl.usageNote, i18n.language)}</span>
                      </div>
                    )}

                    <pre className="overflow-x-auto rounded-xl border border-slate-100 bg-slate-50 p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-slate-800">
                      {tpl.polishBody}
                    </pre>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
