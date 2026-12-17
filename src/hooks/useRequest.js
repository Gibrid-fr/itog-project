import { useEffect, useState } from "react";

// Пока параметр равен null, ждём окончания ввода и отменяем предыдущий запрос.
export function useRequest(load, param) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (param === null) return;
    const controller = new AbortController();
    const { signal } = controller;

    load(param, { signal })
      .then((data) => {
        if (!signal.aborted) setResult({ param, attempt, status: "success", data });
      })
      .catch((error) => {
        if (signal.aborted || error.name === "AbortError") return;
        setResult({ param, attempt, status: "error", error: error.message });
      });

    return () => controller.abort();
  }, [load, param, attempt]);

  if (param === null) return { status: "idle" };
  if (!result || result.param !== param || result.attempt !== attempt) return { status: "loading" };
  return { ...result, retry: () => setAttempt((n) => n + 1) };
}
