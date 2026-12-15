import {
  BarChart3,
  BookOpen,
  Building2,
  ClipboardCheck,
  HelpCircle,
  Home,
  Info,
  Laptop,
  Menu,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GlobalSearch } from './GlobalSearch';
import { LanguageSwitcher } from './LanguageSwitcher';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { to: '/', key: 'home', icon: Home, end: true },
  { to: '/laws', key: 'laws', icon: Scale },
  { to: '/preparations', key: 'preparations', icon: ClipboardCheck },
  { to: '/mos', key: 'mos', icon: Laptop },
  { to: '/urzad', key: 'urzad', icon: Building2 },
  { to: '/faq', key: 'faq', icon: HelpCircle },
  { to: '/stats', key: 'stats', icon: BarChart3 },
  { to: '/glossary', key: 'glossary', icon: BookOpen },
  { to: '/about', key: 'about', icon: Info },
] as const;

export function Layout({ children }: LayoutProps) {
  const { t, i18n } = useTranslation('common');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const baseLng = i18n.language.split('-')[0];
  const showFallbackBanner = baseLng !== 'ru' && baseLng !== 'en';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Top Bar — single responsive GlobalSearch instance */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-2.5 px-4 py-3 sm:px-6">
          <div className="order-1 flex items-center gap-2.5">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t('labels.closeMenu') : t('labels.openMenu')}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-xs">
                EU
              </span>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                    {t('appTitle')}
                  </span>
                  <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-700 ring-1 ring-indigo-200">
                    {t('pocBadge')}
                  </span>
                </div>
                <p className="hidden text-xs text-slate-500 sm:block">{t('appSubtitle')}</p>
              </div>
            </Link>
          </div>

          <div className="order-3 flex basis-full justify-center md:order-2 md:flex-1 md:basis-auto md:px-4">
            <GlobalSearch />
          </div>

          <div className="order-2 md:order-3">
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Optional i18n fallback banner for future partially-translated locales */}
      {showFallbackBanner && (
        <div className="border-b border-indigo-100 bg-indigo-50 px-4 py-2 text-center text-xs text-indigo-900">
          <span className="inline-flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {t('language.fallbackNote')}
          </span>
        </div>
      )}

      {/* Main Layout */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-6 sm:px-6 lg:py-8">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav aria-label={t('nav.mainAria')} className="sticky top-24 space-y-1">
            {navItems.map(({ to, key, icon: Icon, ...rest }) => (
              <NavLink
                key={to}
                to={to}
                end={'end' in rest ? rest.end : false}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white hover:text-indigo-700 hover:shadow-2xs'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(`nav.${key}`)}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.mobileAria')}
          >
            <div
              aria-hidden="true"
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-white p-4 shadow-xl">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-900">{t('appTitle')}</span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t('labels.closeMenu')}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav aria-label={t('nav.mobileAria')} className="space-y-1">
                {navItems.map(({ to, key, icon: Icon, ...rest }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={'end' in rest ? rest.end : false}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(`nav.${key}`)}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Page Content */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Footer Disclaimer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6 text-xs text-slate-600 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl space-y-1">
              <p className="font-semibold text-slate-800">{t('footer.disclaimerTitle')}</p>
              <p className="leading-relaxed">{t('footer.disclaimerText')}</p>
            </div>
            <div className="shrink-0 space-y-1 text-slate-500 sm:text-right">
              <p className="inline-flex items-center gap-1 font-medium text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t('footer.lastGlobalCheck')}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-slate-500">
            <p>{t('footer.privacyNote')}</p>
            <Link
              to="/about"
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-indigo-700 hover:underline"
            >
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('footer.aboutLink')}</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
