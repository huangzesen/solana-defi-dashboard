import { useState, useEffect, useCallback, useRef } from 'react';

const REFRESH_INTERVAL = 60_000; // 60 seconds

export function useApi(fetcher, deps = [], options = {}) {
  const { interval = REFRESH_INTERVAL, enabled = true } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const mountedRef = useRef(true);

  const doFetch = useCallback(async () => {
    if (!enabled) return;
    try {
      const result = await fetcher();
      if (mountedRef.current) {
        setData(result);
        setError(null);
        setLastUpdated(new Date());
        setLoading(false);
      }
    } catch (err) {
      if (mountedRef.current) {
        setError(err.message);
        setLoading(false);
      }
    }
  }, [fetcher, enabled]);

  useEffect(() => {
    mountedRef.current = true;
    doFetch();

    const id = setInterval(doFetch, interval);
    return () => {
      mountedRef.current = false;
      clearInterval(id);
    };
  }, [doFetch, interval, ...deps]);

  return { data, loading, error, lastUpdated, refetch: doFetch };
}

export function useCombinedLoading(...hooks) {
  return hooks.some(h => h.loading);
}
