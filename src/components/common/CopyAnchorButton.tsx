import { AlertCircle, Check, Link2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { copyToClipboard } from '../../utils/clipboard';

interface CopyAnchorButtonProps {
  routePath: string;
  anchorId: string;
}

type CopyState = 'idle' | 'copied' | 'error';

export function CopyAnchorButton({ routePath, anchorId }: CopyAnchorButtonProps) {
  const { t } = useTranslation('common');
  const [status, setStatus] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    const base = window.location.href.split('#')[0];
    const cleanRoute = routePath.startsWith('/') ? routePath : `/${routePath}`;
    const sep = cleanRoute.includes('?') ? '&' : '?';
    const shareUrl = `${base}#${cleanRoute}${sep}id=${encodeURIComponent(anchorId)}`;
    const ok = await copyToClipboard(shareUrl);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setStatus(ok ? 'copied' : 'error');
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      title={t('labels.copyLink')}
      aria-label={t('labels.copyLink')}
      aria-live="polite"
      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700"
    >
      {status === 'copied' && (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span className="text-emerald-700">{t('labels.copied')}</span>
        </>
      )}
      {status === 'error' && (
        <>
          <AlertCircle className="h-3.5 w-3.5 text-rose-600" aria-hidden="true" />
          <span className="text-rose-700">{t('labels.copyFailed')}</span>
        </>
      )}
      {status === 'idle' && (
        <>
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">{t('labels.copyLink')}</span>
        </>
      )}
    </button>
  );
}
