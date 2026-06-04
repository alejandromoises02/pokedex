import { useEffect, useRef } from 'react';

const MAX_AUTO_LOADS = 15;

export function useInfiniteScroll(onIntersect, { enabled = true, key } = {}) {
  const sentinelRef      = useRef(null);
  const onIntersectRef   = useRef(onIntersect);
  const enabledRef       = useRef(enabled);
  const isIntersectingRef = useRef(false);
  const autoLoadCount    = useRef(0);

  useEffect(() => { onIntersectRef.current = onIntersect; });

  useEffect(() => {
    enabledRef.current = enabled;

    if (!enabled || !isIntersectingRef.current) return;
    if (autoLoadCount.current >= MAX_AUTO_LOADS) return;

    autoLoadCount.current += 1;

    const id = setTimeout(() => {
      if (enabledRef.current && isIntersectingRef.current) {
        onIntersectRef.current();
      }
    }, 0);

    return () => clearTimeout(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, key]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting !== isIntersectingRef.current) {
          autoLoadCount.current = 0;
        }
        isIntersectingRef.current = entry.isIntersecting;

        if (entry.isIntersecting && enabledRef.current) {
          autoLoadCount.current = 0;
          onIntersectRef.current();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return sentinelRef;
}
