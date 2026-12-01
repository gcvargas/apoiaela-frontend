import { useEffect, useState } from 'react';

export default function useSupportPrograms(load) {
  const [result, setResult] = useState({ loading: true });
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setResult({ loading: true });
    load(controller.signal).then(
      (data) => { if (!controller.signal.aborted) setResult({ data }); },
      (error) => { if (!controller.signal.aborted) setResult({ error }); },
    );
    return () => controller.abort();
  }, [load, attempt]);
  return { ...result, retry: () => retry(attempt + 1) };
}
