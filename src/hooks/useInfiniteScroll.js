import { useEffect, useRef } from 'react';

export function useInfiniteScroll(onIntersect, { enabled = true } = {}) {
  const sentinelRef = useRef(null);
  const onIntersectRef = useRef(onIntersect);
  const enabledRef = useRef(enabled);
  const isIntersectingRef = useRef(false);

  useEffect(() => { onIntersectRef.current = onIntersect; });

  useEffect(() => {
    enabledRef.current = enabled;
    if (enabled && isIntersectingRef.current) {
      onIntersectRef.current();
    }
  }, [enabled]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isIntersectingRef.current = entry.isIntersecting;
        if (entry.isIntersecting && enabledRef.current) {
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
