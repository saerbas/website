import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Status = "idle" | "copied" | "failed";

interface CopyEmailProps {
  email: string;
  // pill: compact button (hero). display: the address itself, set large (contact footer)
  variant?: "pill" | "display";
  className?: string;
}

const resetAfterMs = 2200;

const labels: Record<Status, string> = {
  idle: "E-Mail kopieren",
  copied: "Kopiert!",
  failed: "Bitte manuell kopieren",
};
const displayLabels: Record<Status, string> = { ...labels, idle: "Klicken zum Kopieren" };

const announce = (status: Status, email: string) =>
  ({
    idle: "",
    copied: `${email} wurde in die Zwischenablage kopiert.`,
    failed: "Kopieren nicht möglich. Bitte markieren Sie die Adresse manuell.",
  })[status];

export function CopyEmail({ email, variant = "pill", className }: CopyEmailProps) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      // No Clipboard API (insecure context, old browser) or permission denied
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), resetAfterMs);
  }

  const Icon = status === "copied" ? Check : Copy;
  // Remounting on status change replays the label's enter animation
  const label = (text: string) => (
    <span key={status} className="block animate-in duration-300 fade-in slide-in-from-bottom-3">
      {text}
    </span>
  );

  const button =
    variant === "display" ? (
      <div className={className}>
        <button type="button" onClick={copy} className="group block cursor-pointer text-left">
          <span className="sr-only">E-Mail-Adresse kopieren: </span>
          <span className="block text-[clamp(1.75rem,0.9rem+3.6vw,4rem)] leading-tight font-semibold tracking-[-0.02em] break-all font-stretch-[112.5%] underline decoration-inverse-border decoration-2 underline-offset-[0.14em] transition-colors group-hover:decoration-inverse-signal">
            {email}
          </span>
          <span
            className={cn(
              "mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              status === "copied"
                ? "border-inverse-signal bg-inverse-signal text-inverse"
                : "border-inverse-border group-hover:border-inverse-foreground",
            )}
          >
            <Icon aria-hidden className="size-4" />
            {label(displayLabels[status])}
          </span>
        </button>
      </div>
    ) : (
      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex h-12 cursor-pointer items-center gap-3 rounded-full pr-5 pl-2 font-medium transition-colors",
          status === "copied"
            ? "bg-signal text-background"
            : "bg-foreground text-background hover:bg-signal",
          className,
        )}
      >
        <span className="grid size-8 place-items-center rounded-full bg-background/15">
          <Icon aria-hidden className="size-4" />
        </span>
        <span className="overflow-hidden">{label(labels[status])}</span>
      </button>
    );

  return (
    <>
      {button}
      <span role="status" className="sr-only">
        {announce(status, email)}
      </span>
    </>
  );
}
