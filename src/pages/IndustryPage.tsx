import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  MonitorSmartphone,
  RotateCcw,
  Search,
  ShoppingCart,
  Smartphone,
  UsersRound,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type PropsWithChildren } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ContactForm } from "@/components/shared/ContactForm";
import { SEO, baseSchemas, breadcrumbSchema, faqSchema } from "@/components/seo/SEO";
import { contact } from "@/config/contact";
import { industries } from "@/data/industries";
import { getIndustryStory, type IndustryDemo } from "@/data/industryStories";
import { services } from "@/data/services";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const AUTO_ADVANCE_MS = 4500;

// Storyline thumbnails for the core systems (paths verified in public/images/services/).
const serviceThumbnails: Record<string, string> = {
  "whatsapp-automation": "/images/services/whatsapp-ai-automation-3d.webp",
  "seo-google-business-profile": "/images/services/local-seo-maps-3d.webp",
  "website-development": "/images/services/websites-web-apps-3d.webp",
  "ecommerce-development": "/images/services/websites-web-apps-3d.webp",
  "crm-lead-management": "/images/services/custom-software-crm-3d.webp",
  "custom-software-development": "/images/services/custom-software-crm-3d.webp",
};

// Neutral icons only (no AI/sparkle/robot glyphs).
const serviceIcons: Record<string, LucideIcon> = {
  "website-development": MonitorSmartphone,
  "custom-software-development": Code2,
  "ai-chatbot-development": MessageSquare,
  "ai-automation": Workflow,
  "whatsapp-automation": MessageCircle,
  "crm-lead-management": UsersRound,
  "saas-development": LayoutDashboard,
  "seo-google-business-profile": Search,
  "ecommerce-development": ShoppingCart,
  "mobile-app-development": Smartphone,
};

/* ----------------------------- Motion helpers ----------------------------- */

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useInView<T extends Element>(options: { once?: boolean; rootMargin?: string } = {}) {
  const { once = true, rootMargin = "0px 0px -10% 0px" } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin]);

  return { ref, inView };
}

function Reveal({ children, className = "", delay = 0 }: PropsWithChildren<{ className?: string; delay?: number }>) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-700 ${EASE} motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------------------- Workflow timeline --------------------------- */

function WorkflowTimeline({ steps, previews }: { steps: string[]; previews: string[] }) {
  const [active, setActive] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ once: false, rootMargin: "0px" });

  const autoPlaying = inView && !paused && !userInteracted && !reducedMotion;

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => setActive((prev) => (prev + 1) % steps.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [autoPlaying, steps.length]);

  const progress = ((active + 1) / steps.length) * 100;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#059669]">
          Step {active + 1} of {steps.length}
        </p>
        <span className="text-xs font-semibold text-slate-500">
          {autoPlaying ? "Playing automatically" : "Tap any step"}
        </span>
      </div>

      {/* Emerald progress bar */}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F4F8FB]">
        <div
          className={`h-full rounded-full bg-[#059669] transition-[width] duration-500 ${EASE} motion-reduce:transition-none`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="relative mt-5 space-y-1.5" role="tablist" aria-label="How the system works, step by step">
        {steps.map((step, index) => {
          const isActive = index === active;
          const isDone = index < active;
          return (
            <li key={step}>
              <button
                type="button"
                role="tab"
                id={`workflow-tab-${index}`}
                aria-selected={isActive}
                aria-controls="workflow-preview"
                onClick={() => {
                  setActive(index);
                  setUserInteracted(true);
                }}
                className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                  isActive
                    ? "border-[#059669]/40 bg-[#059669]/[0.06]"
                    : "border-transparent hover:border-[#E2E8F0] hover:bg-[#FAFBFD]"
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold transition-colors duration-300 ${
                    isActive
                      ? "bg-[#059669] text-white"
                      : isDone
                        ? "bg-[#059669]/15 text-[#059669]"
                        : "border border-[#E2E8F0] bg-[#F4F8FB] text-slate-500"
                  }`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : index + 1}
                </span>
                <span className={`text-sm font-bold ${isActive ? "text-[#0B2559]" : "text-slate-600"}`}>{step}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Real-world preview of the active step */}
      <div
        id="workflow-preview"
        role="tabpanel"
        aria-labelledby={`workflow-tab-${active}`}
        aria-live={userInteracted ? "polite" : "off"}
        className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F4F8FB] p-4"
      >
        <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2559]">What happens</p>
        <p key={active} className="mt-1.5 animate-[fadeIn_0.4s_ease-out] text-sm font-medium leading-6 text-slate-700 motion-reduce:animate-none">
          {previews[active]}
        </p>
      </div>
    </div>
  );
}

/* -------------------------- Hero interactive stage ------------------------ */

function HeroInteractiveStage({
  demo,
  heroImage,
  title,
}: {
  demo: IndustryDemo;
  heroImage: string;
  title: string;
}) {
  const [tab, setTab] = useState<"photo" | "demo">("photo");
  const [option1, setOption1] = useState(demo.group1Options[0]);
  const [option2, setOption2] = useState(demo.group2Options[0]);
  const [confirmed, setConfirmed] = useState(false);

  const handleReset = () => {
    setConfirmed(false);
    setOption1(demo.group1Options[0]);
    setOption2(demo.group2Options[0]);
  };

  return (
    <div className="group">
      <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_24px_50px_-20px_rgba(11,37,89,0.16)]">
        {/* Clean 2-Tab Switcher */}
        <div
          role="tablist"
          aria-label="Preview mode"
          className="grid grid-cols-2 gap-2 border-b border-[#E2E8F0] bg-[#FAFBFD] p-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "photo"}
            onClick={() => setTab("photo")}
            className={`min-h-[44px] rounded-2xl px-4 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
              tab === "photo"
                ? "bg-white text-[#0B2559] shadow-sm ring-1 ring-[#E2E8F0]"
                : "text-slate-600 hover:bg-white/60 hover:text-[#0B2559]"
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "demo"}
            onClick={() => setTab("demo")}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
              tab === "demo"
                ? "bg-[#0B2559] text-white shadow-sm"
                : "text-[#0B2559] hover:bg-white/80"
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
            Try Live Demo
          </button>
        </div>

        {/* Fixed-height stage so switching tabs never shifts the page */}
        <div className="h-[370px] w-full overflow-hidden bg-[#F4F8FB] sm:h-[400px]">
          {tab === "photo" ? (
            <div className="h-full w-full overflow-hidden">
              <img
                src={heroImage}
                alt={`${title} system by Karobar Jadeed`}
                width={1200}
                height={900}
                loading="eager"
                decoding="async"
                className={`h-full w-full object-cover object-[center_20%] transition-transform duration-700 ${EASE} group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
              />
            </div>
          ) : !confirmed ? (
            <div className="flex h-full flex-col justify-between bg-white p-5 sm:p-6">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#059669]">
                    Step 1 • Customer View
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-xs font-bold text-[#0B2559]">
                    Interactive Preview
                  </span>
                </div>

                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2559]">
                    {demo.group1Label}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {demo.group1Options.map((opt) => {
                      const active = option1 === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setOption1(opt)}
                          className={`min-h-[46px] rounded-xl border px-3 py-2 text-left text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                            active
                              ? "border-[#059669] bg-white text-[#0B2559] ring-2 ring-[#059669]/20"
                              : "border-[#E2E8F0] bg-white/80 text-slate-600 hover:border-[#0B2559]/30 hover:bg-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2559]">
                    {demo.group2Label}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {demo.group2Options.map((opt) => {
                      const active = option2 === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setOption2(opt)}
                          className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] ${
                            active
                              ? "border-[#0B2559] bg-[#0B2559] text-white"
                              : "border-[#E2E8F0] bg-white/80 text-slate-600 hover:border-[#0B2559]/30 hover:bg-white"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F8FB] px-4 py-3">
                  <p className="text-xs font-extrabold text-[#0B2559]">
                    Selected: <span className="text-[#059669]">{option1}</span> • {option2}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    Instant WhatsApp confirmation + CRM save
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setConfirmed(true)}
                className="group/demo inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 text-sm font-bold text-white transition-colors hover:bg-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 active:scale-[0.99] sm:text-base"
              >
                {demo.actionLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover/demo:translate-x-1 motion-reduce:transition-none" />
              </button>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#059669]">
                    Step 2 • Instant Automated Result
                  </span>
                </div>

                {/* Card 1: Customer's WhatsApp Message */}
                <div className="rounded-2xl border border-[#059669]/35 bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#059669]">
                      <MessageCircle className="h-4 w-4" />
                      Customer&apos;s WhatsApp Message
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-[#059669]">
                      Auto-Reminder Scheduled ✓
                    </span>
                  </div>
                  <p className="mt-2 rounded-xl bg-[#F4F8FB] p-3 text-sm font-medium leading-6 text-[#0B2559]">
                    {demo.confirmationText(option1, option2)}
                  </p>
                </div>

                {/* Card 2: Owner Dashboard */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2559]">
                    <CheckCircle2 className="h-4 w-4 text-[#059669]" />
                    Your Owner Dashboard (Saved Automatically)
                  </div>
                  <p className="mt-1.5 text-xs font-bold text-slate-600 sm:text-sm">
                    Saved in System ✓ • No Notebook Needed • Status:{" "}
                    <span className="text-[#059669]">Confirmed</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-bold text-[#0B2559] transition-colors hover:border-[#0B2559]/35 hover:bg-[#FAFBFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset &amp; Try Again
                </button>
                <a
                  href="#consultation"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-extrabold text-[#059669] hover:underline"
                >
                  Get this setup
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-bold text-[#0B2559]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#059669]" />
          </span>
          Complete System • Ready in Days
        </span>
      </div>
    </div>
  );
}

/* --------------------------------- Page ---------------------------------- */

export function IndustryPage() {
  const { slug } = useParams();
  const industry = industries.find((item) => item.slug === slug);

  if (!industry) return <Navigate to="/industries" replace />;

  const story = getIndustryStory(industry);
  const heroImage = story.image ?? industry.image;
  const recommended = services.filter((service) => industry.recommendedServices.includes(service.slug));

  return (
    <main className="bg-[#FAFBFD] pt-10 sm:pt-12">
      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }`}</style>
      <SEO
        title={industry.seoTitle}
        description={industry.seoDescription}
        canonicalPath={`/industries/${industry.slug}`}
        image={industry.image}
        jsonLd={[
          ...baseSchemas(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry.title, path: `/industries/${industry.slug}` },
          ]),
          faqSchema(industry.faqs),
        ]}
      />

      {/* ------------------------------ Hero ------------------------------ */}
      <section className="container-page pb-14 pt-28 sm:pb-20 sm:pt-32">
        <Breadcrumbs
          items={[
            { label: "Industries", href: "/industries" },
            { label: industry.title, href: `/industries/${industry.slug}` },
          ]}
        />
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-bold text-[#0B2559]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              {story.label}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B2559] sm:text-5xl lg:text-[56px]">
              {story.headline}
            </h1>
            <p className="mt-5 max-w-xl text-lg font-medium leading-8 text-slate-600">{story.subheadline}</p>

            <ul className="mt-6 flex flex-wrap gap-2" aria-label="What this system includes">
              {industry.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0B2559]"
                >
                  <Check className="h-3.5 w-3.5 text-[#059669]" />
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#consultation"
                className="group/cta inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 text-base font-bold text-white transition-colors hover:bg-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 active:scale-[0.99]"
              >
                Get This System for Your Business
                <ArrowRight className="h-5 w-5 transition-transform group-hover/cta:translate-x-1 motion-reduce:transition-none" />
              </a>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#0B2559] px-6 text-base font-bold text-white transition-colors hover:bg-[#0B2559]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2559] focus-visible:ring-offset-2 active:scale-[0.99]"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </a>
            </div>
          </Reveal>

          {/* Light-mode visual stage + Try Live Demo */}
          <Reveal delay={120}>
            <HeroInteractiveStage
              key={industry.slug}
              demo={story.demo!}
              heroImage={heroImage}
              title={industry.title}
            />
          </Reveal>
        </div>
      </section>

      {/* ------------------------- Before vs. After ------------------------- */}
      <section className="border-y border-[#E2E8F0] bg-white py-14 sm:py-20">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="section-kicker">The Difference</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              Your day before and after the system
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Reveal>
              <article className="h-full rounded-2xl border border-rose-200/70 bg-[#FAFBFD] p-6 sm:p-7">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-rose-700/80">Before</p>
                <h3 className="mt-2 font-display text-xl font-extrabold text-[#0B2559] sm:text-2xl">
                  Without a System (Daily Hassle)
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {story.before.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] font-medium leading-6 text-slate-600">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-200/70">
                        <X className="h-3.5 w-3.5" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
            <Reveal delay={100}>
              <article className="relative h-full overflow-hidden rounded-2xl border border-[#059669]/35 bg-white p-6 shadow-[0_18px_40px_-18px_rgba(5,150,105,0.25)] sm:p-7">
                <div className="absolute inset-x-0 top-0 h-1 bg-[#059669]" />
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#059669]">After</p>
                <h3 className="mt-2 font-display text-xl font-extrabold text-[#0B2559] sm:text-2xl">
                  With Karobar Jadeed (Automated Flow)
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {story.after.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] font-medium leading-6 text-slate-700">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#059669] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------- Workflow + What's Included ------------------- */}
      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <Reveal>
            <p className="section-kicker">How It Works</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              5 steps, running on autopilot
            </h2>
            <p className="mt-3 text-base font-medium leading-7 text-slate-600">
              Tap any step to see exactly what your customer and your team experience.
            </p>
            <div className="mt-6">
              <WorkflowTimeline steps={industry.exampleWorkflow} previews={story.stepPreviews} />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="section-kicker">What's Included</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              Everything set up for you
            </h2>
            <p className="mt-3 text-base font-medium leading-7 text-slate-600">
              We build, connect, and hand over a working system—not just a website.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3">
              {industry.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 transition-colors duration-300 hover:border-[#059669]/40"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <span className="text-sm font-bold leading-6 text-[#0B2559]">{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------------- Recommended Systems ---------------------- */}
      <section className="border-y border-[#E2E8F0] bg-[#F4F8FB] py-14 sm:py-20">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="section-kicker">Recommended Systems</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              The systems behind this solution
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {recommended.map((service, index) => {
              const thumb = serviceThumbnails[service.slug];
              const Icon = serviceIcons[service.slug] ?? Code2;
              return (
                <Reveal key={service.slug} delay={index * 75} className="h-full">
                  <Link
                    to={`/services/${service.slug}`}
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 ${EASE} hover:-translate-y-1 hover:border-[#059669]/40 hover:shadow-[0_20px_40px_-12px_rgba(11,37,89,0.12)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                  >
                    {thumb ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F8FB]">
                        <img
                          src={thumb}
                          alt={`${service.title} system preview by Karobar Jadeed`}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover object-center transition-transform duration-700 ${EASE} group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                        />
                      </div>
                    ) : (
                      <div className="grid aspect-[16/10] w-full place-items-center border-b border-[#E2E8F0] bg-[#F4F8FB]">
                        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#E2E8F0] bg-white text-[#0B2559]">
                          <Icon className="h-6 w-6" />
                        </span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col border-t border-[#E2E8F0]/70 p-5">
                      <h3 className="font-display text-lg font-extrabold tracking-tight text-[#0B2559]">{service.title}</h3>
                      <span className="mt-auto inline-flex min-h-[44px] items-center gap-1.5 pt-2 text-sm font-extrabold text-[#059669]">
                        Explore
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------ FAQ + Consultation ------------------------ */}
      <section id="consultation" className="scroll-mt-28 bg-white py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal>
            <p className="section-kicker">Questions</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              Common questions
            </h2>
            <div className="mt-6 space-y-3">
              {industry.faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="group/faq rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] transition-colors open:border-[#059669]/35 open:bg-white"
                >
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-[15px] font-bold text-[#0B2559] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 group-open/faq:rotate-180 group-open/faq:text-[#059669] motion-reduce:transition-none" />
                  </summary>
                  <p className="px-5 pb-5 text-sm font-medium leading-6 text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="section-kicker">Free Consultation</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-4xl">
              {industry.cta}
            </h2>
            <p className="mt-3 mb-6 text-base font-medium leading-7 text-slate-600">
              Tell us a little about your business. We reply within one working day with a clear plan.
            </p>
            <ContactForm appearance="brand" />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
