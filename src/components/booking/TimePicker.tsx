import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Globe, Loader2 } from "lucide-react";
import { CAL_LINK } from "./CalBooking";

/**
 * Week-by-week time picker drawn by us (dark, 12-hour), fed live by Cal.com's public slots API.
 * Hours and interval come from Cal.com, so changes there show up here automatically.
 */

const [USERNAME, EVENT_SLUG] = CAL_LINK.split("/");
const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

type Slots = Record<string, { start: string }[]>;

/** Monday of the week containing `d`, at local midnight. */
function mondayOf(d: Date) {
  const m = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  m.setDate(m.getDate() - ((m.getDay() + 6) % 7));
  return m;
}
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const ymd = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: TZ });
const fmtRange = (a: Date, b: Date) =>
  `${a.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${b.toLocaleDateString("en-US", {
    month: a.getMonth() === b.getMonth() ? undefined : "short",
    day: "numeric",
  })}`;
const tzLabel = new Intl.DateTimeFormat("en-US", { timeZoneName: "long", timeZone: TZ })
  .formatToParts(new Date())
  .find((p) => p.type === "timeZoneName")?.value;

export default function TimePicker({ onPick }: { onPick: (slotIso: string) => void }) {
  const thisWeek = useMemo(() => mondayOf(new Date()), []);
  const [week, setWeek] = useState(thisWeek);
  const [slots, setSlots] = useState<Slots | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string | null>(null);

  const days = useMemo(() => Array.from({ length: 5 }, (_, i) => addDays(week, i)), [week]);

  useEffect(() => {
    let cancelled = false;
    setSlots(null);
    setFailed(false);
    const url =
      `https://api.cal.com/v2/slots?username=${USERNAME}&eventTypeSlug=${EVENT_SLUG}` +
      `&start=${ymd(week)}&end=${ymd(addDays(week, 5))}&timeZone=${encodeURIComponent(TZ)}`;
    fetch(url, { headers: { "cal-api-version": "2024-09-04" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json: { data: Slots }) => {
        if (cancelled) return;
        setSlots(json.data);
        // Preselect the first day in this week that has openings.
        setDay(days.map(ymd).find((d) => json.data[d]?.length) ?? null);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [week, days]);

  const times = day && slots ? slots[day] ?? [] : [];
  const weekHasSlots = slots && days.some((d) => slots[ymd(d)]?.length);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[20px] font-bold">Select a Date & Time</h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous week"
            disabled={week <= thisWeek}
            onClick={() => setWeek(addDays(week, -7))}
            className="flex size-10 items-center justify-center rounded-full text-[#ffa62a] transition-colors hover:bg-[#ffa62a]/10 disabled:text-[#4a4a4a] disabled:hover:bg-transparent"
          >
            <ChevronLeft className="size-5" />
          </button>
          <span className="min-w-[112px] text-center text-[15px] font-semibold">{fmtRange(days[0], days[4])}</span>
          <button
            type="button"
            aria-label="Next week"
            onClick={() => setWeek(addDays(week, 7))}
            className="flex size-10 items-center justify-center rounded-full text-[#ffa62a] transition-colors hover:bg-[#ffa62a]/10"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="mt-5 grid grid-cols-5 gap-2">
        {days.map((d) => {
          const key = ymd(d);
          const open = !!slots?.[key]?.length;
          const selected = key === day;
          return (
            <button
              key={key}
              type="button"
              disabled={!open}
              onClick={() => setDay(key)}
              aria-pressed={selected}
              className={`flex flex-col items-center rounded-[10px] border py-3 transition-colors ${
                selected
                  ? "border-[#ffa62a] bg-[#ffa62a] text-[#2a1a04]"
                  : open
                    ? "border-[#3b3b3b] text-white hover:border-[#ffa62a]"
                    : "border-transparent text-[#5a5a5a]"
              }`}
            >
              <span className="text-[12px] font-semibold uppercase tracking-wide opacity-80">
                {d.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="mt-1 text-[20px] font-bold leading-none">{d.getDate()}</span>
            </button>
          );
        })}
      </div>

      {/* Times */}
      <div className="mt-6 min-h-[220px]">
        {!slots && !failed && (
          <div className="flex h-[220px] items-center justify-center text-[#a3a3a3]">
            <Loader2 className="size-6 animate-spin" />
          </div>
        )}
        {failed && (
          <p className="rounded-[8px] bg-white/[0.04] p-4 text-[15px] text-[#cfcfcf]">
            We couldn't load times just now. Please call (972) 439-7854 or email info@gohds.co and we'll set it up.
          </p>
        )}
        {slots && !weekHasSlots && (
          <div className="flex h-[220px] flex-col items-center justify-center gap-3 text-center">
            <p className="text-[15px] text-[#a3a3a3]">No openings this week.</p>
            <button type="button" onClick={() => setWeek(addDays(week, 7))} className="text-[15px] font-semibold text-[#ffa62a] hover:underline">
              See next week →
            </button>
          </div>
        )}
        {slots && weekHasSlots && day && (
          <>
            <p className="text-[15px] font-semibold">
              {new Date(`${day}T12:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {times.map(({ start }) => (
                <button
                  key={start}
                  type="button"
                  onClick={() => onPick(start)}
                  className="h-12 rounded-[8px] border border-[#ffa62a]/60 text-[16px] font-semibold text-[#ffa62a] transition-colors hover:bg-[#ffa62a] hover:text-[#2a1a04]"
                >
                  {fmtTime(start)}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <p className="mt-6 flex items-center gap-2 text-[13px] text-[#7d7d7d]">
        <Globe className="size-4" /> Times shown in {tzLabel ?? TZ}
      </p>
    </div>
  );
}

export { fmtTime };
