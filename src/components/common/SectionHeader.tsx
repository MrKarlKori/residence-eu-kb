import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
  icon?: ReactNode;
}

export function SectionHeader({ title, subtitle, badge, icon }: SectionHeaderProps) {
  return (
    <header className="mb-6 space-y-2 border-b border-slate-200 pb-5">
      {badge && (
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
          {badge}
        </span>
      )}
      <div className="flex items-center gap-2.5">
        {icon && <span className="text-indigo-600">{icon}</span>}
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
      </div>
      <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">{subtitle}</p>
    </header>
  );
}
