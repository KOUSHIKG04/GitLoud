"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@repo/ui/lib/utils";
import type { XPostLength } from "@repo/shared/generations";
import type { GenerationOptions } from "@/features/generate/lib/use-generate";

const X_LENGTH_KEY = "gitloud:x-post-length:v1";
const X_LENGTH_CHANGED = "gitloud:x-post-length-changed";

function subscribeToXLength(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === X_LENGTH_KEY || event.key === null) onChange();
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(X_LENGTH_CHANGED, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(X_LENGTH_CHANGED, onChange);
  };
}

function getSavedXLength(): XPostLength {
  try {
    if (window.localStorage.getItem(X_LENGTH_KEY) === "premium")
      return "premium";
  } catch {
    // Storage can be unavailable in private or restricted browser contexts.
  }
  return "standard";
}

function getServerXLength(): XPostLength {
  return "standard";
}

/**
 * X post length is remembered in this browser. Context is per generation.
 */
export function useGenerationOptions() {
  const [context, setContext] = useState("");
  const [temporaryLength, setTemporaryLength] = useState<XPostLength | null>(
    null,
  );
  const savedLength = useSyncExternalStore(
    subscribeToXLength,
    getSavedXLength,
    getServerXLength,
  );
  const xPostLength = temporaryLength ?? savedLength;

  function updateXPostLength(next: XPostLength) {
    try {
      window.localStorage.setItem(X_LENGTH_KEY, next);
      setTemporaryLength(null);
      window.dispatchEvent(new Event(X_LENGTH_CHANGED));
    } catch {
      setTemporaryLength(next);
    }
  }

  const options: GenerationOptions = { context, xPostLength };

  return { options, setContext, setXPostLength: updateXPostLength };
}

export function GenerationOptionsPanel({
  options,
  setContext,
  setXPostLength,
  disabled,
}: {
  options: GenerationOptions;
  setContext: (value: string) => void;
  setXPostLength: (value: XPostLength) => void;
  disabled: boolean;
}) {
  const isPremium = options.xPostLength === "premium";

  return (
    <div className="rounded-sm border border-border">
      <h2 className="px-4 py-3 text-sm font-medium">Options</h2>
      <div className="space-y-4 border-t border-border p-4">
        <label className="block space-y-2">
          <span className="text-sm text-muted-foreground">
            Extra context: tone, audience, or what you learned
          </span>
          <textarea
            value={options.context}
            onChange={(event) => setContext(event.target.value)}
            maxLength={1000}
            disabled={disabled}
            placeholder='e.g. "Explain it as a learning update"'
            className="min-h-24 w-full resize-y border border-input bg-background px-3 py-2 text-sm leading-6 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          />
        </label>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm">
            Write X posts for X Premium (long posts)
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isPremium}
            aria-label="Write X posts for X Premium"
            disabled={disabled}
            onClick={() => setXPostLength(isPremium ? "standard" : "premium")}
            className={cn(
              "relative flex h-5 w-9 shrink-0 items-center rounded-full border p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50",
              isPremium
                ? "border-foreground bg-foreground"
                : "border-border bg-muted",
            )}
          >
            <span
              className={cn(
                "block size-3.5 rounded-full shadow-sm transition-transform",
                isPremium
                  ? "translate-x-4 bg-background"
                  : "translate-x-0 bg-foreground/70",
              )}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
