import { useEffect, useState } from 'react';
import { site } from '../data/site';

let cached = null;

/**
 * Checks once whether the configured resume PDF actually exists,
 * so resume buttons never point at a 404.
 * Returns: 'checking' | 'ready' | 'missing'
 */
export function useResume() {
  const [state, setState] = useState(cached ?? 'checking');
  useEffect(() => {
    if (cached) return;
    let alive = true;
    fetch(site.resumePath, { method: 'HEAD' })
      .then((r) => {
        const type = r.headers.get('content-type') || '';
        // Dev servers return index.html for missing files, so also check the type.
        cached = r.ok && !type.includes('text/html') ? 'ready' : 'missing';
      })
      .catch(() => (cached = 'missing'))
      .finally(() => alive && setState(cached));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}
