export function reportRuntimeError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  console.error("Runtime error", error, context);

  if (typeof window !== "undefined" && "dispatchEvent" in window) {
    window.dispatchEvent(
      new CustomEvent("app-runtime-error", {
        detail: { error, context },
      }),
    );
  }
}
