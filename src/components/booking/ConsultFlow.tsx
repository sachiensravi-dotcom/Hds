import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  Clock,
  Globe,
  HelpCircle,
  MessageSquareWarning,
  PhoneMissed,
  Search,
  Star,
  Target,
  Users,
  Video,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import CalBooking from "./CalBooking";
import TimePicker, { fmtTime } from "./TimePicker";

type Problem = {
  id: string;
  icon: LucideIcon;
  problem: string;
  solution: string;
  pitch: string;
  includes: string[];
  learnMore?: string;
};

/** Each problem a visitor can pick, and the service we recommend for it. */
const PROBLEMS: Problem[] = [
  {
    id: "website",
    icon: Globe,
    problem: "My website doesn't bring in calls or leads",
    solution: "Custom Website Design & Development",
    pitch: "A fast, custom site built around how your customers decide, with clear calls to action on every page.",
    includes: ["Custom design for your brand", "Built to turn visitors into calls", "Fast on every phone"],
    learnMore: "/services/website",
  },
  {
    id: "seo",
    icon: Search,
    problem: "People can't find me on Google",
    solution: "SEO & Answer Engine Optimization",
    pitch: "Get found when nearby customers search for what you do, on Google and in AI answers.",
    includes: ["Technical and on-page SEO", "Local search and Google Business", "Monthly ranking reports"],
    learnMore: "/services/seo",
  },
  {
    id: "ads",
    icon: Target,
    problem: "My ads cost too much and don't convert",
    solution: "Landing Pages & Paid Social",
    pitch: "Focused landing pages and tighter targeting so every ad dollar has a better shot at a sale.",
    includes: ["Conversion-focused landing pages", "Ad campaign setup and tuning", "Tracking you can trust"],
    learnMore: "/services/landing-pages",
  },
  {
    id: "followup",
    icon: Users,
    problem: "Leads slip through the cracks",
    solution: "CRM & Sales Pipeline Automation",
    pitch: "Every lead lands in one place and gets an instant, personal follow-up, even after hours.",
    includes: ["One pipeline for every lead", "Instant text and email follow-up", "Reminders so nothing is missed"],
    learnMore: "/services/crm-automation",
  },
  {
    id: "calls",
    icon: PhoneMissed,
    problem: "I miss calls when I'm busy",
    solution: "Voice AI Receptionist",
    pitch: "An AI voice agent that answers, qualifies and books callers for you, 24/7.",
    includes: ["Answers every call", "Books straight into your calendar", "Sends you a summary"],
    learnMore: "/services/voice-ai",
  },
  {
    id: "reviews",
    icon: Star,
    problem: "I don't have enough good reviews",
    solution: "Reputation Management",
    pitch: "Automatically ask happy customers for reviews and catch unhappy ones before they post.",
    includes: ["Automatic review requests", "Private feedback for low scores", "More 5-star reviews on Google"],
    learnMore: "/services/reputation-management",
  },
  {
    id: "old-leads",
    icon: MessageSquareWarning,
    problem: "Past customers and old leads went quiet",
    solution: "Database Reactivation & Email Nurturing",
    pitch: "Bring old leads and past customers back with campaigns that feel personal, not spammy.",
    includes: ["Reactivation text campaigns", "Automated email flows", "Offers that bring people back"],
    learnMore: "/services/database-reactivation",
  },
  {
    id: "unsure",
    icon: HelpCircle,
    problem: "I'm not sure, I just know it could be better",
    solution: "Free Growth Audit",
    pitch: "We'll review your website, search presence and follow-up, and show you the biggest wins first.",
    includes: ["Website and search review", "Quick wins you can act on", "A clear plan, no pressure"],
  },
];

type Step = "problem" | "solution" | "time" | "details";

const STEP_LABELS: Record<Step, string> = { problem: "Your challenge", solution: "Our recommendation", time: "Pick a time", details: "Your details" };

export default function ConsultFlow() {
  const [step, setStep] = useState<Step>("problem");
  const [choice, setChoice] = useState<Problem | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // On phones the next step can open below the fold: bring the card's top back into view.
  useEffect(() => {
    const el = cardRef.current;
    if (el && step !== "problem" && el.getBoundingClientRect().top < 0) {
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 80, behavior: "smooth" });
    }
  }, [step]);

  const back = () => setStep(step === "details" ? "time" : step === "time" ? "solution" : "problem");
  const notes = choice ? `Challenge: ${choice.problem}\nInterested in: ${choice.solution}` : undefined;

  return (
    <div ref={cardRef} className="mx-auto w-full max-w-[1060px] overflow-hidden rounded-[12px] border border-[#2b2b2b] bg-[#191919] text-white shadow-[0_40px_100px_-40px_rgba(255,166,42,0.35)]">
      <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr]">
        {/* Left: event details, like Calendly's side panel */}
        <aside className="relative border-b border-[#2b2b2b] p-6 md:border-b-0 md:border-r md:p-8">
          {step !== "problem" && (
            <button
              type="button"
              onClick={back}
              aria-label="Back"
              className="mb-5 flex size-11 items-center justify-center rounded-full border border-[#3b3b3b] text-[#ffa62a] transition-colors hover:bg-[#ffa62a]/10"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="" className="size-10 rounded-full bg-black p-1.5 ring-1 ring-[#3b3b3b]" />
            <p className="text-[15px] font-semibold text-[#a3a3a3]">Hyperion Digital Solutions</p>
          </div>
          <h2 className="mt-4 text-[26px] font-bold leading-tight lg:text-[28px]">Free Consultation</h2>

          <ul className="mt-5 flex flex-col gap-3 text-[15px] font-medium text-[#a3a3a3]">
            <li className="flex items-center gap-3">
              <Clock className="size-5 shrink-0" /> 30 min
            </li>
            <li className="flex items-start gap-3">
              <Video className="mt-0.5 size-5 shrink-0" /> Video call details provided upon confirmation
            </li>
          </ul>

          {choice && (
            <div className="mt-6 flex flex-col gap-4 border-t border-[#2b2b2b] pt-6 text-[14px]">
              <div>
                <p className="font-semibold uppercase tracking-wide text-[#7d7d7d]">Your challenge</p>
                <p className="mt-1 text-white">{choice.problem}</p>
              </div>
              {(step === "time" || step === "details") && (
                <div>
                  <p className="font-semibold uppercase tracking-wide text-[#7d7d7d]">We'll talk about</p>
                  <p className="mt-1 text-white">{choice.solution}</p>
                </div>
              )}
              {step === "details" && slot && (
                <div>
                  <p className="font-semibold uppercase tracking-wide text-[#7d7d7d]">Your time</p>
                  <p className="mt-1 text-white">
                    {new Date(slot).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}, {fmtTime(slot)}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step progress */}
          <ol className="mt-8 hidden flex-col gap-2 md:flex" aria-label="Progress">
            {(Object.keys(STEP_LABELS) as Step[]).map((s, i) => {
              const order = ["problem", "solution", "time", "details"];
              const done = order.indexOf(s) < order.indexOf(step);
              const current = s === step;
              return (
                <li key={s} className={`flex items-center gap-3 text-[14px] ${current ? "font-semibold text-white" : "text-[#7d7d7d]"}`}>
                  <span
                    className={`flex size-6 items-center justify-center rounded-full text-[12px] ${
                      done ? "bg-[#ffa62a] text-[#2a1a04]" : current ? "border-2 border-[#ffa62a] text-[#ffa62a]" : "border border-[#4a4a4a]"
                    }`}
                  >
                    {done ? <Check className="size-3.5" /> : i + 1}
                  </span>
                  {STEP_LABELS[s]}
                </li>
              );
            })}
          </ol>
        </aside>

        {/* Right: the current step */}
        <div className="min-h-[560px] p-6 md:p-8">
          {step === "problem" && (
            <div>
              <h3 className="text-[20px] font-bold">What's holding your business back?</h3>
              <p className="mt-1 text-[15px] text-[#a3a3a3]">Pick the one that fits best. It helps us come prepared.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PROBLEMS.map((p) => {
                  const Icon = p.icon;
                  const selected = choice?.id === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setChoice(p);
                        setStep("solution");
                      }}
                      className={`group flex min-h-[64px] items-center gap-3 rounded-[8px] border px-4 py-3 text-left text-[15px] font-semibold transition-all ${
                        selected
                          ? "border-[#ffa62a] bg-[#ffa62a]/10"
                          : "border-[#3b3b3b] hover:border-[#ffa62a] hover:shadow-[0_0_0_1px_#ffa62a]"
                      }`}
                    >
                      <Icon className="size-5 shrink-0 text-[#ffa62a]" />
                      <span className="flex-1">{p.problem}</span>
                      <ArrowRight className="size-4 shrink-0 text-[#5a5a5a] transition-transform group-hover:translate-x-0.5 group-hover:text-[#ffa62a]" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === "solution" && choice && (
            <div className="flex h-full flex-col">
              <p className="text-[13px] font-semibold uppercase tracking-wide text-[#ffa62a]">We recommend</p>
              <h3 className="mt-2 text-[26px] font-bold leading-tight sm:text-[30px]">{choice.solution}</h3>
              <p className="mt-3 max-w-[520px] text-[16px] leading-[1.6] text-[#cfcfcf]">{choice.pitch}</p>

              <ul className="mt-6 flex flex-col gap-3">
                {choice.includes.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15px] font-medium">
                    <BadgeCheck className="size-5 shrink-0 text-[#ffa62a]" /> {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-[8px] bg-white/[0.04] p-4 text-[14px] leading-[1.5] text-[#cfcfcf]">
                <Wrench className="mb-2 size-4 text-[#a3a3a3]" />
                On the call we'll look at your business, walk through how this would work for you, and give you clear
                pricing. No pressure to sign.
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setStep("time")}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#ffa62a] px-8 text-[16px] font-bold text-[#2a1a04] transition-colors hover:bg-[#ffb84d]"
                >
                  Choose a time <ArrowRight className="size-4" />
                </button>
                {choice.learnMore && (
                  <Link to={choice.learnMore} className="text-center text-[15px] font-semibold text-[#a3a3a3] underline-offset-4 hover:underline sm:px-4">
                    Learn more about this service
                  </Link>
                )}
              </div>
            </div>
          )}

          {step === "time" && (
            <TimePicker
              onPick={(start) => {
                setSlot(start);
                setStep("details");
              }}
            />
          )}

          {step === "details" && slot && (
            <div>
              <h3 className="text-[20px] font-bold">Enter your details</h3>
              <CalBooking
                key={slot}
                layout="month_view"
                theme="dark"
                hideDetails
                notes={notes}
                slot={slot}
                className="-mx-2 mt-2 min-h-[480px] sm:-mx-4"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
