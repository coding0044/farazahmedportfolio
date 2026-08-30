type LovableErrorOptions = {
  boundary?: string;
  route?: string;
};

type LovableEvents = {
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: Record<string, unknown>,
  ) => void;
};

declare global {
  interface Window {
    __lovableEvents?: LovableEvents;
    __lovableReportRuntimeError?: (payload: {
      source: string;
      route: string;
      error: unknown;
      context?: Record<string, unknown>;
    }) => void;
  }
}

export function reportLovableError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const route = window.location?.pathname ?? "/";
  const payload = {
    source: "react_error_boundary",
    route,
    error,
    context,
  };

  window.__lovableEvents?.captureException?.(error, {
    source: "react_error_boundary",
    route,
    ...context,
  }, { mechanism: "react_error_boundary" });

  window.__lovableReportRuntimeError?.(payload);
}
