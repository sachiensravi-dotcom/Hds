import { useEffect, useRef } from "react";
import { CalendarClock, Mail, Phone } from "lucide-react";

/**
 * Your Cal.com booking link: "<username>/<event-slug>", e.g. "hyperion/30min".
 * Set VITE_CAL_LINK in Vercel (Project → Settings → Environment Variables), or replace the fallback here.
 * Meeting hours (11 AM – 5 PM Central, Mon–Fri) are set in Cal.com under Availability; the calendar
 * below reads them live, so changes there show up here automatically.
 */
export const CAL_LINK: string = import.meta.env.VITE_CAL_LINK || "gohds/30min";

const NAMESPACE = "hyperion-meeting";
const EMBED_SRC = "https://app.cal.com/embed/embed.js";

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, (...args: unknown[]) => void>;
  q: unknown[];
};

declare global {
  interface Window {
    Cal?: CalFn;
  }
}

/** Cal.com's official embed loader, typed. Queues calls until embed.js has loaded. */
function loadCal(): CalFn {
  const w = window;
  if (w.Cal) return w.Cal;
  const push = (target: { q: unknown[] }, args: unknown) => target.q.push(args);
  const cal = function (...args: unknown[]) {
    const self = w.Cal!;
    if (!self.loaded) {
      self.ns = {};
      self.q = self.q || [];
      const s = document.createElement("script");
      s.src = EMBED_SRC;
      s.async = true;
      document.head.appendChild(s);
      self.loaded = true;
    }
    if (args[0] === "init") {
      const api = function (...a: unknown[]) {
        push(api as unknown as { q: unknown[] }, a);
      } as unknown as { q: unknown[] } & ((...a: unknown[]) => void);
      api.q = api.q || [];
      const namespace = args[1];
      if (typeof namespace === "string") {
        self.ns[namespace] = self.ns[namespace] || api;
        push(self.ns[namespace] as unknown as { q: unknown[] }, args);
        push(self, ["initNamespace", namespace]);
      } else push(self, args);
      return;
    }
    push(self, args);
  } as CalFn;
  cal.q = [];
  cal.ns = {};
  w.Cal = cal;
  return cal;
}

/** Each mount gets its own Cal namespace, so remounting with new settings starts clean. */
let mountCount = 0;

type CalLayout = "week_view" | "month_view" | "column_view";

export default function CalBooking({
  layout = "week_view",
  hideDetails = false,
  className = "",
  theme = "dark",
  notes,
  slot,
}: {
  layout?: CalLayout;
  theme?: "dark" | "light";
  /** Prefills the booking form's "Additional notes" field. */
  notes?: string;
  /** ISO start time: opens straight to the booking form for that slot. */
  slot?: string;
  /** Hide Cal.com's own event title/description column (when the page already says it). */
  hideDetails?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!CAL_LINK || !ref.current) return;
    const Cal = loadCal();
    const namespace = `${NAMESPACE}-${layout}-${theme}-${++mountCount}`;
    Cal("init", namespace, { origin: "https://app.cal.com" });
    const ns = Cal.ns[namespace];
    ns("inline", {
      elementOrSelector: ref.current,
      calLink: slot ? `${CAL_LINK}?date=${slot.slice(0, 10)}&slot=${encodeURIComponent(new Date(slot).toISOString())}` : CAL_LINK,
      config: { layout, theme, ...(notes ? { notes } : {}) },
    });
    ns("ui", {
      theme,
      layout,
      hideEventTypeDetails: hideDetails,
      cssVarsPerTheme: {
        dark: { "cal-brand": "#ffa62a", "cal-brand-text": "#2a1a04", "cal-bg": "#191919", "cal-bg-muted": "#191919", "cal-bg-emphasis": "#262626", "cal-border-subtle": "#2b2b2b" },
        light: { "cal-brand": "#e08a0b", "cal-brand-text": "#ffffff" },
      },
    });
  }, [layout, hideDetails, theme, notes, slot]);

  if (!CAL_LINK) {
    // Shown until the Cal.com link is configured, so the page is never empty.
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-5 rounded-[8px] border border-dashed border-[#3b3b3b] p-8 text-center">
        <CalendarClock className="size-10 text-[#ffa62a]" strokeWidth={1.5} />
        <div>
          <p className="text-[22px] text-white">Online booking is almost ready</p>
          <p className="mt-2 max-w-[420px] text-[15px] leading-[1.6] text-[#989898]">
            In the meantime, call or email and we'll find a time that works, Monday to Friday, 11 AM – 5 PM Central.
          </p>
        </div>
        <div className="flex w-full max-w-[420px] flex-col gap-3 sm:flex-row">
          <a href="tel:9724397854" className="flex flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#ffa62a] px-5 py-3.5 font-bold text-[#2a1a04]">
            <Phone className="size-4" /> Call us
          </a>
          <a href="mailto:info@gohds.co" className="flex flex-1 items-center justify-center gap-2 rounded-[8px] border border-white/15 px-5 py-3.5 font-bold text-white">
            <Mail className="size-4" /> Email us
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={className || "min-h-[620px] w-full overflow-auto rounded-[8px] border border-[#2b2b2b] bg-[#141414]"}
      aria-label="Booking calendar"
    />
  );
}
