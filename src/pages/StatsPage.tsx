import {
  BarChart3,
  Clock,
  CreditCard,
  FileCheck2,
  Fingerprint,
  Hash,
  Info,
  MapPin,
  MessageSquare,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionHeader } from '../components/common/SectionHeader';
import { statsDataset } from '../data/stats';
import { getLocalized } from '../i18n';
import type { StatsVoivodeshipId, VoivodeshipStageStat } from '../types/content';

type StageTabId = 'caseNumber' | 'biometrics' | 'decision' | 'card';

interface StageBarsProps {
  rows: VoivodeshipStageStat[];
  unit: 'days' | 'months';
  minScale: number;
  description: string;
}

function StageBars({ rows, unit, minScale, description }: StageBarsProps) {
  const { t } = useTranslation(['pages', 'common']);

  const maxScale = useMemo(
    () => Math.max(...rows.map((r) => r.max), minScale),
    [rows, minScale],
  );

  if (rows.length === 0) {
    return (
      <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-sm text-slate-500">
        {t('pages:stats.noDataForFilter')}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600">{description}</p>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-5 rounded-full bg-indigo-200" />
            {t('pages:stats.legendRange')}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-1.5 rounded-full bg-indigo-700" />
            {t('pages:stats.legendMedian')}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {rows.map((row) => {
          const regionLabel = t(`common:labels.voivodeships.${row.voivodeship}`);
          const rangeLeft = Math.min(Math.round((row.min / maxScale) * 100), 96);
          const rawWidth = Math.round(((row.max - row.min) / maxScale) * 100);
          const rangeWidth = Math.min(Math.max(rawWidth, 4), 100 - rangeLeft);
          const medianPos = Math.min(Math.round((row.median / maxScale) * 100), 98);

          const medianLabel =
            unit === 'months'
              ? t('pages:stats.monthsShort', { value: row.median })
              : t('pages:stats.daysShort', { value: row.median });
          const rangeText =
            unit === 'months'
              ? t('pages:stats.rangeLabel', { min: row.min, max: row.max })
              : t('pages:stats.daysRangeLabel', { min: row.min, max: row.max });

          return (
            <div key={row.voivodeship} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-900">{regionLabel}</span>
                  {row.sampleCases < 3 && (
                    <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-amber-200/80">
                      {t('pages:stats.smallSample')}
                    </span>
                  )}
                  {row.mos2Cases && row.mos2Cases > 0 && (
                    <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800 ring-1 ring-sky-200/80">
                      {t('pages:stats.mos2ShareTag', { count: row.mos2Cases })}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-bold text-indigo-700">{medianLabel}</span>
                  {row.min !== row.max && <span>({rangeText})</span>}
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-600">
                    {t('pages:stats.casesCount', { count: row.sampleCases })}
                  </span>
                </div>
              </div>
              <div
                role="progressbar"
                aria-label={regionLabel}
                aria-valuenow={row.median}
                aria-valuemin={0}
                aria-valuemax={maxScale}
                className="relative h-3.5 w-full overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className="absolute top-0.5 bottom-0.5 rounded-full bg-indigo-200"
                  style={{ left: `${rangeLeft}%`, width: `${rangeWidth}%` }}
                />
                <div
                  className="absolute top-0 bottom-0 w-2 -translate-x-1/2 rounded-full bg-indigo-700 shadow-2xs"
                  style={{ left: `${medianPos}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StatsPage() {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const [voivFilter, setVoivFilter] = useState<'all' | StatsVoivodeshipId>('all');
  const [activeTab, setActiveTab] = useState<StageTabId>('decision');

  const allVoivodeshipsWithData = useMemo(() => {
    const counts = new Map<StatsVoivodeshipId, number>();
    const add = (list: VoivodeshipStageStat[]) => {
      for (const item of list) {
        counts.set(item.voivodeship, (counts.get(item.voivodeship) ?? 0) + item.sampleCases);
      }
    };
    add(statsDataset.toCaseNumberDays);
    add(statsDataset.toBiometricsDays);
    add(statsDataset.toDecisionMonths);
    add(statsDataset.decisionToCardDays);
    add(statsDataset.submitToCardMonths);

    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([v]) => v);
  }, []);

  const comparisonRows = useMemo(() => {
    const findIn = (list: VoivodeshipStageStat[], v: StatsVoivodeshipId) =>
      list.find((r) => r.voivodeship === v);

    return allVoivodeshipsWithData
      .filter((v) => voivFilter === 'all' || v === voivFilter)
      .map((voivodeship) => ({
        voivodeship,
        caseNumber: findIn(statsDataset.toCaseNumberDays, voivodeship),
        biometrics: findIn(statsDataset.toBiometricsDays, voivodeship),
        decision: findIn(statsDataset.toDecisionMonths, voivodeship),
        cardAfterDecision: findIn(statsDataset.decisionToCardDays, voivodeship),
        submitToCard: findIn(statsDataset.submitToCardMonths, voivodeship),
      }));
  }, [allVoivodeshipsWithData, voivFilter]);

  const filterRows = (list: VoivodeshipStageStat[]) =>
    voivFilter === 'all' ? list : list.filter((r) => r.voivodeship === voivFilter);

  const maxTopicShare = useMemo(
    () => Math.max(...statsDataset.topTopics.map((topic) => topic.sharePercent), 1),
    [],
  );
  const maxVoivShare = useMemo(
    () => Math.max(...statsDataset.voivodeshipActivity.map((v) => v.sharePercent), 1),
    [],
  );
  const maxMonthlyMessages = useMemo(
    () => Math.max(...statsDataset.monthly2026.map((pt) => pt.messages), 1),
    [],
  );

  const stageTabs: Array<{ id: StageTabId; icon: typeof Hash; totalN: number }> = [
    {
      id: 'caseNumber',
      icon: Hash,
      totalN: statsDataset.toCaseNumberDays.reduce((s, r) => s + r.sampleCases, 0),
    },
    {
      id: 'biometrics',
      icon: Fingerprint,
      totalN: statsDataset.toBiometricsDays.reduce((s, r) => s + r.sampleCases, 0),
    },
    {
      id: 'decision',
      icon: Clock,
      totalN: statsDataset.toDecisionMonths.reduce((s, r) => s + r.sampleCases, 0),
    },
    {
      id: 'card',
      icon: CreditCard,
      totalN:
        statsDataset.decisionToCardDays.reduce((s, r) => s + r.sampleCases, 0) +
        statsDataset.submitToCardMonths.reduce((s, r) => s + r.sampleCases, 0),
    },
  ];

  const renderCell = (stat: VoivodeshipStageStat | undefined, unit: 'days' | 'months') => {
    if (!stat) return <span className="text-slate-300">—</span>;
    const val =
      unit === 'months'
        ? t('pages:stats.monthsShort', { value: stat.median })
        : t('pages:stats.daysShort', { value: stat.median });
    return (
      <div className="space-y-0.5">
        <span className="font-bold text-slate-900">{val}</span>
        <span className="block font-mono text-[11px] text-slate-500">
          {t('pages:stats.casesCount', { count: stat.sampleCases })}
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title={t('pages:stats.title')}
        subtitle={t('pages:stats.subtitle')}
        badge={getLocalized(statsDataset.periodLabel, i18n.language)}
        icon={<BarChart3 className="h-6 w-6" aria-hidden="true" />}
      />

      {/* Transparent Methodology Banner */}
      <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/80 p-4 text-sm text-sky-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" />
        <div className="space-y-0.5">
          <p className="font-semibold text-sky-900">{t('pages:stats.methodologyTitle')}</p>
          <p className="text-sky-900/90">{t('pages:stats.methodologyText')}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wide">
              {t('pages:stats.kpiMessages')}
            </span>
            <MessageSquare className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {statsDataset.messagesAnalyzed2025_2026.toLocaleString('ru-RU')}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            2025: {statsDataset.messages2025.toLocaleString('ru-RU')} · 2026:{' '}
            {statsDataset.messages2026.toLocaleString('ru-RU')}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wide">
              {t('pages:stats.kpiUsers')}
            </span>
            <Users className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {statsDataset.uniqueUsersWithTimelines}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t('common:labels.verifiedAt', { date: statsDataset.generatedAt })}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wide">
              {t('pages:stats.kpiObservations')}
            </span>
            <FileCheck2 className="h-4 w-4 text-amber-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {statsDataset.totalStageObservations}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t('pages:stats.monthsShort', { value: statsDataset.overallDecisionMedianMonths })}{' '}
            ({t('pages:stats.colDecision').toLowerCase()})
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold uppercase tracking-wide">
              {t('pages:stats.kpiVoivodeships')}
            </span>
            <MapPin className="h-4 w-4 text-rose-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {statsDataset.voivodeshipsWithDataCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t('pages:stats.outOf16')}</p>
        </div>
      </div>

      {/* Voivodeship Filter + Side-by-Side Comparison Table */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t('pages:stats.comparisonTitle')}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">{t('pages:stats.comparisonSubtitle')}</p>
          </div>

          <select
            aria-label={t('pages:stats.filterByVoivodeship')}
            value={voivFilter}
            onChange={(e) => setVoivFilter(e.target.value as 'all' | StatsVoivodeshipId)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-indigo-400 focus:outline-none"
          >
            <option value="all">{t('common:labels.voivodeships.all')}</option>
            {allVoivodeshipsWithData.map((v) => (
              <option key={v} value={v}>
                {t(`common:labels.voivodeships.${v}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-600">
                <th className="px-3 py-2.5">{t('pages:stats.colVoivodeship')}</th>
                <th className="px-3 py-2.5">{t('pages:stats.colCaseNumber')}</th>
                <th className="px-3 py-2.5">{t('pages:stats.colBiometrics')}</th>
                <th className="px-3 py-2.5">{t('pages:stats.colDecision')}</th>
                <th className="px-3 py-2.5">{t('pages:stats.colCardAfterDecision')}</th>
                <th className="px-3 py-2.5">{t('pages:stats.colSubmitToCard')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparisonRows.map((row) => (
                <tr key={row.voivodeship} className="hover:bg-indigo-50/30">
                  <td className="px-3 py-2.5 font-semibold text-slate-900">
                    {t(`common:labels.voivodeships.${row.voivodeship}`)}
                  </td>
                  <td className="px-3 py-2.5">{renderCell(row.caseNumber, 'days')}</td>
                  <td className="px-3 py-2.5">{renderCell(row.biometrics, 'days')}</td>
                  <td className="px-3 py-2.5">{renderCell(row.decision, 'months')}</td>
                  <td className="px-3 py-2.5">{renderCell(row.cardAfterDecision, 'days')}</td>
                  <td className="px-3 py-2.5">{renderCell(row.submitToCard, 'months')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive 4-Stage Explorer */}
      <section className="space-y-4 rounded-2xl border border-indigo-200/80 bg-white p-5 shadow-2xs sm:p-6">
        <h2 className="text-lg font-bold text-slate-900">{t('pages:stats.stageExplorerTitle')}</h2>

        <div
          className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
          role="tablist"
          aria-label={t('pages:stats.stageExplorerTitle')}
        >
          {stageTabs.map(({ id, icon: Icon, totalN }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                id={`stats-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="stats-stage-panel"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(`pages:stats.tabs.${id}`)}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {totalN}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="stats-stage-panel"
          role="tabpanel"
          aria-labelledby={`stats-tab-${activeTab}`}
          className="pt-1"
        >
          {activeTab === 'caseNumber' && (
            <StageBars
              rows={filterRows(statsDataset.toCaseNumberDays)}
              unit="days"
              minScale={180}
              description={t('pages:stats.stageDesc.caseNumber')}
            />
          )}
          {activeTab === 'biometrics' && (
            <StageBars
              rows={filterRows(statsDataset.toBiometricsDays)}
              unit="days"
              minScale={210}
              description={t('pages:stats.stageDesc.biometrics')}
            />
          )}
          {activeTab === 'decision' && (
            <StageBars
              rows={filterRows(statsDataset.toDecisionMonths)}
              unit="months"
              minScale={24}
              description={t('pages:stats.stageDesc.decision')}
            />
          )}
          {activeTab === 'card' && (
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  {t('pages:stats.colCardAfterDecision')}
                </h3>
                <StageBars
                  rows={filterRows(statsDataset.decisionToCardDays)}
                  unit="days"
                  minScale={60}
                  description={t('pages:stats.stageDesc.cardAfterDecision')}
                />
              </div>
              <div className="space-y-3 border-t border-slate-100 pt-6">
                <h3 className="text-sm font-bold text-slate-900">
                  {t('pages:stats.colSubmitToCard')}
                </h3>
                <StageBars
                  rows={filterRows(statsDataset.submitToCardMonths)}
                  unit="months"
                  minScale={24}
                  description={t('pages:stats.stageDesc.submitToCard')}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Voivodeship Discussion Activity & Topic Distribution */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">
            {t('pages:stats.voivActivityHeading')}
          </h2>
          <div className="space-y-3">
            {statsDataset.voivodeshipActivity.map((item) => {
              const label = t(`common:labels.voivodeships.${item.voivodeship}`);
              const width = Math.max(Math.round((item.sharePercent / maxVoivShare) * 100), 4);
              return (
                <div key={item.voivodeship} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>{label}</span>
                    <span className="font-semibold text-slate-900">
                      {item.sharePercent}% ({t('pages:stats.mentionsCount', { count: item.mentions })})
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={label}
                    aria-valuenow={item.sharePercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                  >
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <h2 className="text-base font-bold text-slate-900">{t('pages:stats.topTopics')}</h2>
          <div className="space-y-3">
            {statsDataset.topTopics.map((topic) => {
              const label = getLocalized(topic.label, i18n.language);
              const relativeWidth = Math.max(Math.round((topic.sharePercent / maxTopicShare) * 100), 6);
              return (
                <div key={topic.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                    <span>{label}</span>
                    <span className="font-bold text-slate-900">{topic.sharePercent}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={label}
                    aria-valuenow={topic.sharePercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
                  >
                    <div
                      className="h-full rounded-full bg-amber-500"
                      style={{ width: `${relativeWidth}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 2026 Monthly Discussion Activity */}
      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <TrendingUp className="h-4 w-4 text-indigo-600" aria-hidden="true" />
          {t('pages:stats.monthly2026Heading')}
        </h2>
        <div className="grid grid-cols-6 items-end gap-2 pt-2 sm:grid-cols-12">
          {statsDataset.monthly2026.map((pt) => {
            const heightPct = Math.max(Math.round((pt.messages / maxMonthlyMessages) * 100), 8);
            return (
              <div key={pt.month} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-medium text-slate-500">{pt.messages}</span>
                <div className="flex h-28 w-full items-end rounded-t bg-slate-100 px-1 pt-1">
                  <div
                    className="w-full rounded-t bg-indigo-500 transition-all"
                    style={{ height: `${heightPct}%` }}
                    title={`${pt.month}: ${pt.messages}`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-600">
                  {getLocalized(pt.label, i18n.language)}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
