import { Building2, CheckCircle2, Clock, CreditCard, ExternalLink, MapPin } from 'lucide-react';
import { useEffect, useState, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { ChangeNoticeBanner } from '../components/common/ChangeNoticeBanner';
import { CommunityNoteCard } from '../components/common/CommunityNoteCard';
import { CopyAnchorButton } from '../components/common/CopyAnchorButton';
import { SectionHeader } from '../components/common/SectionHeader';
import { SourceBadge } from '../components/common/SourceBadge';
import { urzadPhases, voivodeshipNotes } from '../data/urzad';
import { useDeepLinkTarget } from '../hooks/useDeepLinkTarget';
import { getLocalized } from '../i18n';
import type { VoivodeshipNote } from '../types/content';

export function UrzadPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const location = useLocation();
  const [selectedVoivodeship, setSelectedVoivodeship] = useState<VoivodeshipNote['id']>(() => {
    const param = new URLSearchParams(location.search).get('voivodeship');
    const match = voivodeshipNotes.find((v) => v.id === param);
    return match ? match.id : voivodeshipNotes[0].id;
  });

  useEffect(() => {
    const param = new URLSearchParams(location.search).get('voivodeship');
    const match = voivodeshipNotes.find((v) => v.id === param);
    if (match) {
      setSelectedVoivodeship(match.id);
    }
  }, [location.search]);

  const targetId = useDeepLinkTarget(selectedVoivodeship);

  const activeVoivodeship =
    voivodeshipNotes.find((item) => item.id === selectedVoivodeship) ?? voivodeshipNotes[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + delta + voivodeshipNotes.length) % voivodeshipNotes.length;
    setSelectedVoivodeship(voivodeshipNotes[nextIndex].id);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title={t('pages:urzad.title')}
        subtitle={t('pages:urzad.subtitle')}
        icon={<Building2 className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Quick In-Page Jump Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => scrollToSection('urzad-voivodeships')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:urzad.jumpVoivodeships')}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('urzad-lifecycle')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:urzad.jumpLifecycle')}
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('urzad-post-decision')}
          className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
        >
          {t('pages:urzad.jumpPostDecision')}
        </button>
      </div>

      {/* Voivodeship Selector (8 regions) */}
      <section
        id="urzad-voivodeships"
        className={`scroll-mt-32 space-y-4 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
          targetId === 'urzad-voivodeships'
            ? 'border-indigo-400 ring-2 ring-indigo-100'
            : 'border-indigo-200'
        }`}
      >
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <MapPin className="h-5 w-5 text-indigo-600" aria-hidden="true" />
            {t('pages:urzad.voivodeshipHeading')}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{t('pages:urzad.voivodeshipSubtitle')}</p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label={t('pages:urzad.voivodeshipHeading')}
        >
          {voivodeshipNotes.map((region, idx) => {
            const active = region.id === activeVoivodeship.id;
            return (
              <button
                key={region.id}
                id={`tab-voiv-${region.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="panel-voivodeship"
                onClick={() => setSelectedVoivodeship(region.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t(`common:labels.voivodeships.${region.id}`)}
              </button>
            );
          })}
        </div>

        <div
          id="panel-voivodeship"
          role="tabpanel"
          aria-labelledby={`tab-voiv-${activeVoivodeship.id}`}
          className="space-y-4 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200/80">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {t('pages:urzad.portalLabel')}
              </p>
              <a
                href={activeVoivodeship.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline"
              >
                <span>{activeVoivodeship.portalName}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              {activeVoivodeship.secondaryPortal && (
                <div className="mt-1">
                  <a
                    href={activeVoivodeship.secondaryPortal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-700 hover:underline"
                  >
                    <span>{getLocalized(activeVoivodeship.secondaryPortal.label, i18n.language)}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200/80">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {t('pages:urzad.waitLabel')}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {t('pages:urzad.waitRangeValue', {
                  min: activeVoivodeship.typicalWaitRange.min,
                  max: activeVoivodeship.typicalWaitRange.max,
                })}
              </p>
            </div>

            <div className="rounded-lg bg-white p-3 ring-1 ring-slate-200/80">
              <p className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                {t('pages:urzad.feeHintLabel')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {getLocalized(activeVoivodeship.stampDutyAccountHint, i18n.language)}
              </p>
              <a
                href={activeVoivodeship.paymentPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
              >
                <span>{t('pages:urzad.paymentPageLink')}</span>
                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <ul className="space-y-2">
            {activeVoivodeship.practicalTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                  aria-hidden="true"
                />
                <span>{getLocalized(tip, i18n.language)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Post-Submission Lifecycle */}
      <section id="urzad-lifecycle" className="scroll-mt-32 space-y-5 md:scroll-mt-24">
        <h2 className="text-xl font-bold text-slate-900">{t('pages:urzad.lifecycleHeading')}</h2>

        {urzadPhases.map((phase) => {
          const isHighlighted = targetId === phase.id;
          return (
            <article
              key={phase.id}
              id={phase.id}
              className={`scroll-mt-32 space-y-4 rounded-2xl border bg-white p-5 shadow-2xs transition sm:p-6 md:scroll-mt-24 ${
                isHighlighted
                  ? 'border-indigo-400 ring-2 ring-indigo-100'
                  : phase.isPostDecision
                    ? 'border-emerald-300 ring-1 ring-emerald-100'
                    : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${
                      phase.isPostDecision ? 'bg-emerald-600' : 'bg-indigo-600'
                    }`}
                  >
                    {phase.order}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {getLocalized(phase.title, i18n.language)}
                      </h3>
                      {phase.isPostDecision && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                          {t('pages:urzad.postDecisionBadge')}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      {getLocalized(phase.summary, i18n.language)}
                    </p>
                  </div>
                </div>
                <CopyAnchorButton routePath="/urzad" anchorId={phase.id} />
              </div>

              {phase.changeNotice && <ChangeNoticeBanner notice={phase.changeNotice} />}

              <ul className="space-y-2">
                {phase.actions.map((action, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        phase.isPostDecision ? 'text-emerald-600' : 'text-indigo-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{getLocalized(action, i18n.language)}</span>
                  </li>
                ))}
              </ul>

              {phase.communityNotes.map((note) => (
                <CommunityNoteCard key={note.id} note={note} />
              ))}

              <SourceBadge verifiedAt={phase.verifiedAt} sources={phase.officialSources} />
            </article>
          );
        })}
      </section>
    </div>
  );
}
