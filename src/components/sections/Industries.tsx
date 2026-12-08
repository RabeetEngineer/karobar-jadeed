import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/Section";
import { industries } from "@/data/industries";

type IndustryShowcase = {
  category: string;
  image: string;
  outcome: string;
  problemSolved: string;
  summary: string;
};

// Image paths verified against public/images/industries/ (optimized 1200px .webp; originals kept as .jpeg).
const showcaseContent: Record<string, IndustryShowcase> = {
  "clinics-healthcare": {
    category: "Healthcare",
    image: "/images/industries/clinics-healthcare.webp",
    summary: "Online appointments, WhatsApp reminders, and a patient CRM so no inquiry slips through.",
    problemSolved: "Missed calls and appointments scattered across notebooks and chats.",
    outcome: "Bookings confirmed on WhatsApp and every patient inquiry tracked in one CRM.",
  },
  "online-quran-academies": {
    category: "Quran Education",
    image: "/images/industries/online-quran-academies.webp",
    summary: "Trial class booking, timezone-aware follow-ups, and a student CRM for families worldwide.",
    problemSolved: "Overseas parent inquiries lost across time zones and slow trial follow-ups.",
    outcome: "Trial classes booked online with automatic WhatsApp follow-ups and fee reminders.",
  },
  "schools-institutes": {
    category: "Schools & Institutes",
    image: "/images/industries/schools-institutes.webp",
    summary: "Admission inquiry forms, parent updates, and organized student records in one system.",
    problemSolved: "Admission inquiries and parent messages handled manually by busy staff.",
    outcome: "Admissions captured online and parents updated automatically on WhatsApp.",
  },
  "restaurants-cafes": {
    category: "Restaurants & Cafes",
    image: "/images/industries/restaurants-cafes.webp",
    summary: "Digital menus, WhatsApp orders, and table reservations that keep customers coming back.",
    problemSolved: "Orders and reservations lost in busy phone lines and unread chats.",
    outcome: "Orders and bookings arrive organized, with repeat-customer offers sent automatically.",
  },
  "real-estate": {
    category: "Real Estate",
    image: "/images/industries/real-estate.webp",
    summary: "Property listings, instant lead capture, and follow-up pipelines that close more deals.",
    problemSolved: "Buyer leads from ads and portals forgotten without timely follow-up.",
    outcome: "Every lead captured, qualified, and moved through a clear sales pipeline.",
  },
  "ecommerce-stores": {
    category: "Ecommerce Stores",
    image: "/images/industries/ecommerce-stores.webp",
    summary: "A fast online store with WhatsApp ordering and order updates that build trust.",
    problemSolved: "Selling only through social pages with manual order tracking.",
    outcome: "Customers order from a branded store and receive automatic order updates.",
  },
};

const homepageIndustries = industries
  .filter((industry) => industry.slug in showcaseContent)
  .slice(0, 6)
  .map((industry) => ({ slug: industry.slug, title: industry.title, ...showcaseContent[industry.slug] }));

type ShowcaseItem = (typeof homepageIndustries)[number];

function IndustryCard({ item, index, revealed }: { item: ShowcaseItem; index: number; revealed: boolean }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    // Outer wrapper owns the staggered entrance so its delay never affects hover transitions.
    <div
      className={`h-full transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        revealed ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: revealed ? `${index * 75}ms` : "0ms" }}
    >
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#059669]/40 hover:shadow-[0_20px_40px_-12px_rgba(11,37,89,0.12)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
        {/* Top Visual Stage â€” no overlay, photo stays fully sharp */}
        <Link
          to={`/industries/${item.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F4F8FB]"
        >
          <img
            src={item.image}
            alt={`${item.title} digital system by Karobar Jadeed`}
            loading="lazy"
            decoding="async"
            width={1200}
            height={900}
            className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </Link>

        {/* Bottom Content Body */}
        <div className="flex flex-1 flex-col justify-between border-t border-[#E2E8F0]/70 bg-white p-5 sm:p-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F4F8FB] px-2.5 py-1 text-xs font-bold text-[#0B2559]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              {item.category}
            </span>
            <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0B2559]">
              <Link to={`/industries/${item.slug}`} className="outline-none focus-visible:underline">
                {item.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{item.summary}</p>

            {/* Quick-peek panel: grid-rows trick animates height smoothly without layout jumps */}
            <div
              id={panelId}
              role="region"
              aria-label={`How we solve it for ${item.title}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <ul className="mt-4 space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-4">
                  <li className="text-sm leading-6 text-slate-600">
                    <span className="block text-xs font-extrabold uppercase tracking-[0.12em] text-[#0B2559]">
                      Problem Solved
                    </span>
                    {item.problemSolved}
                  </li>
                  <li className="text-sm leading-6 text-slate-600">
                    <span className="block text-xs font-extrabold uppercase tracking-[0.12em] text-[#059669]">
                      Automated Outcome
                    </span>
                    {item.outcome}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer actions â€” 44px+ tap targets */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0]/70 pt-3">
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls={panelId}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 -ml-2 text-sm font-bold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#059669]"
            >
              How We Solve It
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
              />
            </button>
            <Link
              to={`/industries/${item.slug}`}
              className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-2 -mr-2 text-sm font-extrabold text-[#059669] transition-colors hover:bg-[#059669]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#059669]"
            >
              View Solution
              <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}

export function Industries() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    // Fall back to visible content when observers are unavailable or reduced motion is preferred.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Section id="industries" className="bg-[#F4F8FB] pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
      <div className="mb-8 max-w-3xl sm:mb-10">
        <p className="section-kicker">Industries</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-5xl">
          Industry-Specific Solutions for Modern Businesses
        </h2>
        <p className="mt-4 text-base font-medium leading-7 text-slate-600">
          Systems shaped around how your customers ask, book, order, and pay.
        </p>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {homepageIndustries.map((item, index) => (
          <IndustryCard key={item.slug} item={item} index={index} revealed={revealed} />
        ))}
      </div>

      <div className="mt-8">
        <Button asChild variant="secondary">
          <Link to="/industries">
            View All Industries <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
