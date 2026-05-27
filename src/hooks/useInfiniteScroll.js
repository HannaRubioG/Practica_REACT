import { useEffect, useRef } from 'react';

export function useInfiniteScroll(callback, hasMore, loading) {
  const observerRef = useRef();

  useEffect(() => {
    if (loading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          callback();
        }
      },
      { threshold: 1.0 }
    );
    if (observerRef.current) observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [loading, hasMore, callback]);

  return observerRef;
}