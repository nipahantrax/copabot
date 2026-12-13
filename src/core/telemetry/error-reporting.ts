/**
 * Client-side runtime error reporter for React error boundaries.
 * Captures contextual route metadata and forwards diagnostics to any attached host telemetry hook.
 */

type TelemetryErrorOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

type HostTelemetryBridge = {
  track?: (event: string, properties?: Record<string, unknown>) => string | null;
  captureException?: (
    error: unknown,
    context?: Record<string, unknown>,
    options?: TelemetryErrorOptions,
  ) => void;
};

declare global {
  interface Window {
    __appTelemetry?: HostTelemetryBridge;
    __lovableEvents?: HostTelemetryBridge;
    __lovableReportRuntimeError?: (payload: {
      message: string;
      stack?: string;
      filename?: string;
    }) => void;
  }
}

const MAX_SERIALIZED_LENGTH = 2000;

/** Normalizes arbitrary thrown values (Error, Response, or plain objects) into readable strings. */
function describeThrown(error: unknown): string {
  if (error instanceof Response) {
    return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
  }
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  const { message } = (error ?? {}) as { message?: unknown };
  if (typeof message === "string" && message.length > 0) return message;
  try {
    return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
  } catch {
    return String(error);
  }
}

/** Reports an error caught by a React error boundary without rethrowing. */
export function reportRuntimeError(error: unknown, context: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const bridge = window.__appTelemetry ?? window.__lovableEvents;
  bridge?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context,
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error",
    },
  );

  const stack = error instanceof Error ? error.stack : undefined;
  window.__lovableReportRuntimeError?.({
    message: describeThrown(error),
    ...(stack !== undefined && { stack }),
    filename: window.location.pathname,
  });
}
