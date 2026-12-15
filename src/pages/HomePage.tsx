import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  ClipboardCheck,
  HelpCircle,
  Laptop,
  Scale,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const roadmapSteps = [
  { step: 1, to: '/laws', titleKey: 'step1Title', descKey: 'step1Desc' },
  { step: 2, to: '/preparations', titleKey: 'step2Title', descKey: 'step2Desc' },
  { step: 3, to: '/mos', titleKey: 'step3Title', descKey: 'step3Desc' },
  { step: 4, to: '/urzad', titleKey: 'step4Title', descKey: 'step4Desc' },
  { step: 5, to: '/urzad?id=urzad-post-decision', titleKey: 'step5Title', descKey: 'step5Desc' },
] as const;

const quickSections = [
  { to: '/laws', navKey: 'laws', icon: Scale, color: 'bg-indigo-50 text-indigo-700' },
  {
    to: '/preparations',
    navKey: 'preparations',
    icon: ClipboardCheck,
    color: 'bg-emerald-50 text-emerald-700',
  },
  { to: '/mos', navKey: 'mos', icon: Laptop, color: 'bg-sky-50 text-sky-700' },
  { to: '/urzad', navKey: 'urzad', icon: Building2, color: 'bg-amber-50 text-amber-700' },
  { to: '/faq', navKey: 'faq', icon: HelpCircle, color: 'bg-purple-50 text-purple-700' },
  { to: '/stats', navKey: 'stats', icon: BarChart3, color: 'bg-rose-50 text-rose-700' },
  { to: '/glossary', navKey: 'glossary', icon: BookOpen, color: 'bg-slate-100 text-slate-700' },
] as const;

export function HomePage() {
  const { t } = useTranslation(['pages', 'common']);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-600 to-slate-900 p-6 text-white shadow-sm sm:p-8">
        <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-indigo-50 backdrop-blur">
          {t('pages:home.badge')}
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
          {t('pages:home.title')}
        </h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-indigo-100 sm:text-base">
          {t('pages:home.subtitle')}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            to="/preparations"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-xs transition hover:bg-indigo-50"
          >
            <span>{t('common:nav.preparations')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/mos"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <span>{t('common:nav.mos')}</span>
          </Link>
        </div>
      </section>

      {/* 5-Step Roadmap */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t('pages:home.roadmapTitle')}</h2>
          <p className="text-sm text-slate-600">{t('pages:home.roadmapSubtitle')}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {roadmapSteps.map((item) => (
            <Link
              key={item.step}
              to={item.to}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-indigo-300 hover:shadow-sm"
            >
              <div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900 group-hover:text-indigo-700">
                  {t(`pages:home.roadmapSteps.${item.titleKey}`)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {t(`pages:home.roadmapSteps.${item.descKey}`)}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                {t('common:labels.goTo')}{' '}
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Section Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">{t('pages:home.sectionsTitle')}</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickSections.map(({ to, navKey, icon: Icon, color }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-xs"
            >
              <div className="flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${color}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  {t(`common:nav.${navKey}`)}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
