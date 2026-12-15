import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Extracts a deep-link target element ID from `?id=...` (RFC-3986 safe inside HashRouter)
 * with backward-compatible fallback to `#anchor`.
 */
export function useDeepLinkTarget(readyKey?: string | number | boolean): string | null {
  const location = useLocation();

  const targetId = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const fromQuery = params.get('id')?.trim();
    if (fromQuery) return fromQuery;

    const fromHash = location.hash.replace(/^#/, '').trim();
    return fromHash.length > 0 ? fromHash : null;
  }, [location.search, location.hash]);

  useEffect(() => {
    if (!targetId) return;

    const frameId = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [targetId, readyKey]);

  return targetId;
}

/**
 * Scrolls to top of the page on route transitions that do not target a specific item.
 */
export function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const hasTarget = Boolean(params.get('id') || location.hash);
    if (!hasTarget && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [location.pathname, location.search, location.hash]);

  return null;
}
