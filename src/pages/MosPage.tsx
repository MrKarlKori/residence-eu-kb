import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileWarning,
  HelpCircle,
  Info,
  Laptop,
  ListChecks,
  MessageSquareText,
  Search,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { ChangeNoticeBanner } from '../components/common/ChangeNoticeBanner';
import { CommunityNoteCard } from '../components/common/CommunityNoteCard';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';
import { SectionHeader } from '../components/common/SectionHeader';
import { SourceBadge } from '../components/common/SourceBadge';
import {
  mosQuestionableFields,
  mosStatusLifecycle,
  mosSteps,
  mosTechSpecs,
} from '../data/mos';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getAllLocalizedValues, getLocalized } from '../i18n';

type MosTab = 'steps' | 'fields';

const statusToneClasses = {
  neutral: 'border-slate-200 bg-slate-50 text-slate-800',
  amber: 'border-amber-200 bg-amber-50 text-amber-900',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
} as const;

export function MosPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const [searchParams, setSearchParams] = useSearchParams();
  const [fieldFilter, setFieldFilter] = useState('');

  const tabParam = searchParams.get('tab');
  const idParam = searchParams.get('id');
  const isFieldDeepLink = Boolean(
    idParam &&
      (idParam === 'mos-questionable-fields' ||
        mosQuestionableFields.some((f) => f.id === idParam)),
  );
  const activeTab: MosTab =
    tabParam === 'fields' || (tabParam !== 'steps' && isFieldDeepLink) ? 'fields' : 'steps';

  const targetId = useDeepLinkTarget(`${activeTab}|${fieldFilter}`);

  const [openFieldIds, setOpenFieldIds] = useState<Record<string, boolean>>(() => {
    if (idParam && mosQuestionableFields.some((f) => f.id === idParam)) {
      return { [idParam]: true };
    }
    return { [mosQuestionableFields[0].id]: true };
  });

  useEffect(() => {
    if (!targetId) return;
    if (mosQuestionableFields.some((f) => f.id === targetId)) {
      setFieldFilter('');
      setOpenFieldIds((prev) => ({ ...prev, [targetId]: true }));
    }
  }, [targetId]);

  const setTab = (next: MosTab) => {
    const updated = new URLSearchParams(searchParams);
    updated.set('tab', next);
    updated.delete('id');
    setSearchParams(updated, { replace: true });
  };

  const toggleField = (id: string) => {
    setOpenFieldIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const normalizedQuery = fieldFilter.trim().toLowerCase();
  const filteredFields = mosQuestionableFields.filter((field) => {
    if (!normalizedQuery) return true;
    const haystack = [
      field.fieldLabelPl,
      getAllLocalizedValues(field.title),
      getAllLocalizedValues(field.whatToWrite),
      field.watchOut ? getAllLocalizedValues(field.watchOut) : '',
      field.communityTip ? getAllLocalizedValues(field.communityTip) : '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const allFilteredOpen =
    filteredFields.length > 0 && filteredFields.every((f) => Boolean(openFieldIds[f.id]));

  const toggleAllFields = () => {
    if (allFilteredOpen) {
      setOpenFieldIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const f of filteredFields) {
      next[f.id] = true;
    }
    setOpenFieldIds(next);
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title={t('pages:mos.title')}
        subtitle={t('pages:mos.subtitle')}
        badge="wnioskimos.cudzoziemcy.gov.pl"
        icon={<Laptop className="h-6 w-6" aria-hidden="true" />}
      />

      <ChangeNoticeBanner
        notice={{
          ru: t('pages:mos.topNotice', { lng: 'ru' }),
          en: t('pages:mos.topNotice', { lng: 'en' }),
        }}
      />

      {/* Subsection Switcher Tabs */}
      <div
        role="tablist"
        aria-label={t('pages:mos.title')}
        className="inline-flex flex-wrap rounded-xl border border-slate-200 bg-white p-1 shadow-2xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'steps'}
          onClick={() => setTab('steps')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'steps'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <ListChecks className="h-4 w-4" aria-hidden="true" />
          <span>{t('pages:mos.tabSteps')}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] ${
              activeTab === 'steps'
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {mosSteps.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'fields'}
          onClick={() => setTab('fields')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === 'fields'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t('pages:mos.tabFields')}</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] ${
              activeTab === 'fields'
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {mosQuestionableFields.length}
          </span>
        </button>
      </div>

      {/* TAB 1: Step-by-Step Workflow + Non-Obvious MOS 2.0 Cheat Sheet */}
      {activeTab === 'steps' && (
        <div className="space-y-6">
          {/* Non-Obvious MOS 2.0 Quick Reference Card */}
          <section
            id="mos-quick-ref"
            className="space-y-5 rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-2xs sm:p-6"
          >
            <div className="flex items-center gap-2">
              <Info className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              <h2 className="text-lg font-bold text-slate-900">
                {t('pages:mos.quickRefHeading')}
              </h2>
            </div>

            {/* Status Lifecycle */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('pages:mos.quickRefStatusesTitle')}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {mosStatusLifecycle.map((st, idx) => (
                  <div
                    key={st.id}
                    className={`rounded-xl border p-3.5 ${statusToneClasses[st.tone]}`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-xs font-bold">
                      <span>{idx + 1}.</span>
                      <span>{st.statusPl}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                      {getLocalized(st.meaning, i18n.language)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Gotchas */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('pages:mos.quickRefSpecsTitle')}
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {mosTechSpecs.map((spec) => (
                  <div
                    key={spec.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                  >
                    <p className="text-xs font-semibold text-slate-500">
                      {getLocalized(spec.label, i18n.language)}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      {getLocalized(spec.value, i18n.language)}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {getLocalized(spec.gotcha, i18n.language)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Step-by-Step Workflow */}
          <ol className="space-y-5">
            {mosSteps.map((step) => {
              const isHighlighted = targetId === step.id;
              return (
                <li
                  key={step.id}
                  id={step.id}
                  className={`scroll-mt-32 space-y-4 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
                    isHighlighted
                      ? 'border-indigo-400 ring-2 ring-indigo-100'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                        {step.stepNumber}
                      </span>
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {getLocalized(step.title, i18n.language)}
                        </h2>
                        <p className="mt-1 text-sm text-slate-600">
                          {getLocalized(step.summary, i18n.language)}
                        </p>
                      </div>
                    </div>
                    <CopyAnchorButton routePath="/mos" anchorId={step.id} />
                  </div>

                  <ul className="space-y-2 pl-1">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                          aria-hidden="true"
                        />
                        <span>{getLocalized(detail, i18n.language)}</span>
                      </li>
                    ))}
                  </ul>

                  {step.commonPitfall && (
                    <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-sm text-rose-950">
                      <AlertTriangle
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold">{t('pages:mos.pitfallLabel')}: </span>
                        <span>{getLocalized(step.commonPitfall, i18n.language)}</span>
                      </div>
                    </div>
                  )}

                  {step.communityNotes.map((note) => (
                    <CommunityNoteCard key={note.id} note={note} />
                  ))}

                  <SourceBadge verifiedAt={step.verifiedAt} sources={step.officialSources} />
                </li>
              );
            })}
          </ol>

          {/* CTA Banner to Open Questionable Fields Subsection */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-indigo-950">
                  {t('pages:mos.openFieldsCtaTitle')}
                </h2>
                <p className="mt-0.5 text-sm text-indigo-900/80">
                  {t('pages:mos.openFieldsCtaText')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setTab('fields')}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-indigo-700"
            >
              <span>{t('pages:mos.openFieldsCtaButton')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: Dedicated Questionable Wniosek Fields Subsection */}
      {activeTab === 'fields' && (
        <section
          id="mos-questionable-fields"
          className="scroll-mt-32 space-y-4 md:scroll-mt-24"
        >
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <HelpCircle className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              {t('pages:mos.fieldsHeading')}
            </h2>
            <p className="text-sm text-slate-600">{t('pages:mos.fieldsSubtitle')}</p>
          </div>

          {/* Search & Expand/Collapse Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={fieldFilter}
                onChange={(e) => setFieldFilter(e.target.value)}
                placeholder={t('pages:mos.fieldsFilterPlaceholder')}
                aria-label={t('pages:mos.fieldsFilterPlaceholder')}
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
              />
            </div>

            {filteredFields.length > 0 && (
              <button
                type="button"
                onClick={toggleAllFields}
                className="self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:self-auto"
              >
                {allFilteredOpen ? t('pages:mos.collapseAll') : t('pages:mos.expandAll')}
              </button>
            )}
          </div>

          {filteredFields.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              {t('pages:mos.fieldsEmpty')}
            </p>
          ) : (
            <div className="space-y-3">
              {filteredFields.map((field) => {
                const isOpen = Boolean(openFieldIds[field.id]);
                const isHighlighted = targetId === field.id;
                const panelId = `mos-field-panel-${field.id}`;

                return (
                  <article
                    key={field.id}
                    id={field.id}
                    className={`scroll-mt-32 overflow-hidden rounded-2xl border bg-white shadow-2xs transition md:scroll-mt-24 ${
                      isHighlighted
                        ? 'border-indigo-400 ring-2 ring-indigo-100'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 p-4 sm:p-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleField(field.id)}
                        className="flex flex-1 items-center justify-between gap-3 text-left"
                      >
                        <div className="space-y-1">
                          <span className="inline-block rounded bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-800 ring-1 ring-indigo-200/70">
                            {field.fieldLabelPl}
                          </span>
                          <h3 className="text-base font-bold text-slate-900">
                            {getLocalized(field.title, i18n.language)}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                            isOpen ? 'rotate-180 text-indigo-600' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <CopyAnchorButton routePath="/mos?tab=fields" anchorId={field.id} />
                    </div>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="space-y-3 border-t border-slate-100 bg-slate-50/50 px-4 py-4 sm:px-5"
                      >
                        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3.5 text-sm">
                          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                            {t('pages:mos.fieldWhatToWrite')}
                          </p>
                          <p className="leading-relaxed text-slate-800">
                            {getLocalized(field.whatToWrite, i18n.language)}
                          </p>
                        </div>

                        {field.watchOut && (
                          <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-sm text-amber-950">
                            <AlertTriangle
                              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="font-semibold">
                                {t('pages:mos.fieldWatchOut')}:{' '}
                              </span>
                              <span>{getLocalized(field.watchOut, i18n.language)}</span>
                            </div>
                          </div>
                        )}

                        {field.communityTip && (
                          <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-3 text-sm text-slate-700">
                            <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-800">
                              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                              {t('pages:mos.fieldCommunityTip')}
                            </p>
                            <p className="leading-relaxed">
                              {getLocalized(field.communityTip, i18n.language)}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
