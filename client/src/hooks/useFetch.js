import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api.js";

/** Loads data from the API, and cancels the request when the path changes. */
export function useFetch(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    // Earlier results stay visible while new ones load.
    setState((current) => ({ ...current, loading: true, error: null }));
    api(path, { signal: controller.signal })
      .then(({ data }) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (!controller.signal.aborted) setState({ data: null, loading: false, error });
      });
    return () => controller.abort();
  }, [path, version]);

  const reload = useCallback(() => setVersion((n) => n + 1), []);
  return { ...state, reload };
}
