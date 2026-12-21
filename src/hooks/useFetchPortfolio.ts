import { useEffect, useState } from "react";

interface FetchState<T> {
  loading: boolean;
  error: Error | null;
  data: T | null;
}

function useFetchPortfolio<T>(endpoint: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    loading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    const getData = async () => {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data = (await response.json()) as T;
        setState({ loading: false, error: null, data });
      } catch (err) {
        if (controller.signal.aborted) return;
        const error = err instanceof Error ? err : new Error(String(err));
        console.error(error);
        setState({ loading: false, error, data: null });
      }
    };

    getData();
    return () => controller.abort();
  }, [endpoint]);

  return state;
}

export default useFetchPortfolio;
