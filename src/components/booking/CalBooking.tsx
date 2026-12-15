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

export default function CalBooking() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!CAL_LINK || !ref.current) return;
    const Cal = loadCal();
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const ns = Cal.ns[NAMESPACE];
    ns("inline", {
      elementOrSelector: ref.current,
      calLink: CAL_LINK,
      config: { layout: "week_view", theme: "dark" },
    });
    ns("ui", {
      theme: "dark",
      layout: "week_view",
      hideEventTypeDetails: false,
      cssVarsPerTheme: { dark: { "cal-brand": "#ffa62a", "cal-bg": "#141414", "cal-bg-emphasis": "#1f1f1f" } },
    });
  }, []);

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
      className="min-h-[620px] w-full overflow-auto rounded-[8px] border border-[#2b2b2b] bg-[#141414]"
      aria-label="Booking calendar"
    />
  );
}
