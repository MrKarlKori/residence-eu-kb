import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  CreditCard,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChangeNoticeBanner } from '../components/common/ChangeNoticeBanner';
import { CommunityNoteCard } from '../components/common/CommunityNoteCard';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';
import { SectionHeader } from '../components/common/SectionHeader';
import { SourceBadge } from '../components/common/SourceBadge';
import {
  checklistItems,
  paymentGuides,
  prepTopics,
  voivodeshipPaymentLinks,
} from '../data/preparations';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getLocalized } from '../i18n';
import type { ChecklistItem, ChecklistPriority } from '../types/content';
import { copyToClipboard } from '../utils/clipboard';

export const CHECKLIST_STORAGE_KEY = 'rezydent_kb_checklist_v1';

const categoryOrder: ChecklistItem['category'][] = [
  'identity',
  'stay',
  'income',
  'language',
  'housing',
  'fees',
];

const priorityBadgeClass: Record<ChecklistPriority, string> = {
  required: 'bg-indigo-50 text-indigo-700',
  recommended: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200/70',
  conditional: 'bg-slate-100 text-slate-600',
};

function loadSavedChecked(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: Record<string, boolean> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'boolean') {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function PreparationsPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const targetId = useDeepLinkTarget();
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(loadSavedChecked);
  const [copiedPaymentId, setCopiedPaymentId] = useState<{
    id: string;
    status: 'copied' | 'error';
  } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedMap]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedMap({});
  };

  const handleCopyTransferTitle = async (id: string, titleText: string) => {
    const ok = await copyToClipboard(titleText);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setCopiedPaymentId({ id, status: ok ? 'copied' : 'error' });
    timerRef.current = window.setTimeout(() => {
      setCopiedPaymentId(null);
      timerRef.current = null;
    }, 2000);
  };

  const requiredItems = checklistItems.filter((item) => item.priority === 'required');
  const progress = {
    total: requiredItems.length,
    done: requiredItems.filter((item) => Boolean(checkedMap[item.id])).length,
    percent:
      requiredItems.length === 0
        ? 0
        : Math.round(
            (requiredItems.filter((item) => Boolean(checkedMap[item.id])).length /
              requiredItems.length) *
              100,
          ),
  };
  const hasAnyChecked = checklistItems.some((item) => Boolean(checkedMap[item.id]));

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const priorityLabelKey = (priority: ChecklistPriority) => {
    if (priority === 'required') return 'common:labels.required';
    if (priority === 'recommended') return 'common:labels.recommended';
    return 'common:labels.optional';
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('pages:preparations.title')}
        subtitle={t('pages:preparations.subtitle')}
        icon={<ClipboardCheck className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Quick In-Page Jump Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => scrollToSection('prep-checklist')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:preparations.checklistHeading')}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('prep-payments')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:preparations.paymentsHeading')}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('prep-guides')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:preparations.guidesHeading')}
        </button>
      </div>

      {/* Interactive Checklist */}
      <section
        id="prep-checklist"
        className="scroll-mt-32 rounded-2xl border border-indigo-200 bg-white p-5 shadow-2xs sm:p-6 md:scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t('pages:preparations.checklistHeading')}
            </h2>
            <p className="text-xs text-slate-500">{t('pages:preparations.checklistSavedHint')}</p>
          </div>
          <button
            type="button"
            disabled={!hasAnyChecked}
            onClick={resetChecklist}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {t('common:labels.resetChecklist')}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>
              {t('pages:preparations.checklistProgress', {
                done: progress.done,
                total: progress.total,
                percent: progress.percent,
              })}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={t('pages:preparations.checklistHeading')}
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${progress.percent}%` }}
            />
          </div>
        </div>

        {/* Grouped Items */}
        <div className="mt-5 space-y-5">
          {categoryOrder.map((category) => {
            const items = checklistItems.filter((item) => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category} className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                  {t(`pages:preparations.categories.${category}`)}
                </h3>
                <div className="space-y-2">
                  {items.map((item) => {
                    const checked = Boolean(checkedMap[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={`flex items-start gap-3 rounded-xl border p-3 transition ${
                          checked
                            ? 'border-emerald-200 bg-emerald-50/60'
                            : 'border-slate-200 bg-slate-50/40 hover:border-indigo-200 hover:bg-white'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(item.id)}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-sm font-medium ${
                                checked ? 'text-slate-500 line-through' : 'text-slate-900'
                              }`}
                            >
                              {getLocalized(item.label, i18n.language)}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${priorityBadgeClass[item.priority]}`}
                            >
                              {t(priorityLabelKey(item.priority))}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {getLocalized(item.hint, i18n.language)}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payments Subsection (No bank IBANs — instructions + direct official voivodeship links) */}
      <section
        id="prep-payments"
        className={`scroll-mt-32 space-y-5 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
          targetId === 'prep-payments'
            ? 'border-indigo-400 ring-2 ring-indigo-100'
            : 'border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
              <CreditCard className="h-5 w-5 text-indigo-600" aria-hidden="true" />
              {t('pages:preparations.paymentsHeading')}
            </h2>
            <p className="text-sm text-slate-600">{t('pages:preparations.paymentsSubtitle')}</p>
          </div>
          <CopyAnchorButton routePath="/preparations" anchorId="prep-payments" />
        </div>

        <div
          role="note"
          className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 text-sm text-amber-950"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
          <p className="leading-relaxed">{t('pages:preparations.paymentsNoIbanBanner')}</p>
        </div>

        {/* 3 Payment Type Cards */}
        <div className="grid gap-4 lg:grid-cols-3">
          {paymentGuides.map((pay) => {
            const feedback = copiedPaymentId?.id === pay.id ? copiedPaymentId.status : null;
            return (
              <article
                key={pay.id}
                className="flex flex-col justify-between space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                    {getLocalized(pay.amountLabel, i18n.language)}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {getLocalized(pay.title, i18n.language)}
                  </h3>
                  <div className="space-y-1 text-xs text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">
                        {t('pages:preparations.paymentsWhenLabel')}:{' '}
                      </span>
                      {getLocalized(pay.whenToPay, i18n.language)}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-900">
                        {t('pages:preparations.paymentsRecipientLabel')}:{' '}
                      </span>
                      {getLocalized(pay.recipientType, i18n.language)}
                    </p>
                  </div>

                  <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {t('pages:preparations.paymentsTitleLabel')}
                      </span>
                      <button
                        type="button"
                        aria-live="polite"
                        onClick={() => void handleCopyTransferTitle(pay.id, pay.transferTitleExample)}
                        className="inline-flex items-center gap-1 rounded border border-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:border-indigo-300 hover:text-indigo-700"
                      >
                        {feedback === 'copied' && (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">{t('common:labels.copied')}</span>
                          </>
                        )}
                        {feedback === 'error' && (
                          <>
                            <AlertCircle className="h-3 w-3 text-rose-600" aria-hidden="true" />
                            <span className="text-rose-700">{t('common:labels.copyFailed')}</span>
                          </>
                        )}
                        {feedback === null && (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>{t('common:labels.copyTitle')}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="font-mono text-[11px] leading-relaxed text-slate-800">
                      {pay.transferTitleExample}
                    </p>
                  </div>
                </div>

                <p className="rounded-lg bg-amber-50/70 p-2.5 text-xs leading-relaxed text-amber-950 ring-1 ring-amber-200/60">
                  {getLocalized(pay.importantNote, i18n.language)}
                </p>
              </article>
            );
          })}
        </div>

        {/* Official Payment Links by Voivodeship */}
        <div className="space-y-3 pt-2">
          <h3 className="text-base font-bold text-slate-900">
            {t('pages:preparations.paymentsVoivHeading')}
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {voivodeshipPaymentLinks.map((item) => (
              <div
                key={item.voivodeship}
                className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50/40 p-4"
              >
                <p className="text-sm font-bold text-slate-900">
                  {t(`common:labels.voivodeships.${item.voivodeship}`)}
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  {getLocalized(item.note, i18n.language)}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={item.paymentPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-100"
                  >
                    <span>{getLocalized(item.paymentPageLabel, i18n.language)}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                  {item.procedurePageUrl && item.procedurePageLabel && (
                    <a
                      href={item.procedurePageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100"
                    >
                      <span>{getLocalized(item.procedurePageLabel, i18n.language)}</span>
                      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Requirement Pillars */}
      <section id="prep-guides" className="scroll-mt-32 space-y-5 md:scroll-mt-24">
        <h2 className="text-xl font-bold text-slate-900">
          {t('pages:preparations.guidesHeading')}
        </h2>
        {prepTopics.map((topic) => {
          const isHighlighted = targetId === topic.id;
          return (
            <article
              key={topic.id}
              id={topic.id}
              className={`scroll-mt-32 space-y-4 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
                isHighlighted ? 'border-indigo-400 ring-2 ring-indigo-100' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {getLocalized(topic.title, i18n.language)}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {getLocalized(topic.subtitle, i18n.language)}
                  </p>
                </div>
                <CopyAnchorButton routePath="/preparations" anchorId={topic.id} />
              </div>

              {topic.changeNotice && <ChangeNoticeBanner notice={topic.changeNotice} />}

              <ul className="space-y-2">
                {topic.keyRules.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{getLocalized(rule, i18n.language)}</span>
                  </li>
                ))}
              </ul>

              {topic.watchOut && (
                <div className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-sm text-rose-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
                  <span>{getLocalized(topic.watchOut, i18n.language)}</span>
                </div>
              )}

              {topic.communityNotes.map((note) => (
                <CommunityNoteCard key={note.id} note={note} />
              ))}

              <SourceBadge verifiedAt={topic.verifiedAt} sources={topic.officialSources} />
            </article>
          );
        })}
      </section>
    </div>
  );
}
