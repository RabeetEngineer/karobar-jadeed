import { ArrowRight } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/shared/Section";

type BentoService = {
  badge: string;
  badgeDetail: string;
  colSpan: string;
  hook: string;
  image: string;
  isLive?: boolean;
  objectFitClass?: string;
  slug: string;
  stageHeight: string;
  title: string;
};

const bentoServices: BentoService[] = [
  {
    title: "WhatsApp AI & 24/7 Automation",
    hook: "Never Miss a Customer Inquiry—Day or Night",
    badge: "Auto-Reply in 3s • Instant Booking",
    badgeDetail: "Active 24/7 • Instant Lead Routing",
    image: "/images/services/whatsapp-ai-automation-3d.webp",
    slug: "whatsapp-automation",
    colSpan: "md:col-span-7",
    stageHeight: "aspect-[16/9] md:aspect-auto md:h-80",
    isLive: true,
  },
  {
    title: "Local SEO & Google Maps",
    hook: "Show Up #1 When Nearby Customers Search",
    badge: "#1 Map Pack • 5.0★ Trust",
    badgeDetail: "Verified Local Signals & Reviews",
    image: "/images/services/local-seo-maps-3d.webp",
    slug: "seo-google-business-profile",
    colSpan: "md:col-span-5",
    stageHeight: "aspect-[16/9] md:aspect-auto md:h-80",
    objectFitClass: "object-contain bg-[#F4F8FB]",
  },
  {
    title: "Websites & Web Apps",
    hook: "Fast Online Store & 24/7 Booking System",
    badge: "0.8s Fast Load • Online Orders",
    badgeDetail: "Mobile-First • Built to Convert",
    image: "/images/services/websites-web-apps-3d.webp",
    slug: "website-development",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
  {
    title: "POS & Smart Shop Billing",
    hook: "3-Second Billing, Auto Stock & Daily Cash Control",
    badge: "Fast Bill • Stock Synced",
    badgeDetail: "Real-Time Inventory & Receipts",
    image: "/images/services/pos-shop-billing-3d.webp",
    slug: "custom-software-development",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
  {
    title: "Custom Software & CRM",
    hook: "Your Entire Business Organized on One Screen",
    badge: "Zero Paperwork • Full Control",
    badgeDetail: "Unified Pipelines & Team Tasks",
    image: "/images/services/custom-software-crm-3d.webp",
    slug: "crm-lead-management",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
];

function LivingBentoCard({ item }: { item: BentoService }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0, hovered: false });
  const [pinned, setPinned] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: normX, y: normY, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, hovered: false });
  };

  const rotateX = tilt.hovered ? (-tilt.y * 5).toFixed(2) : "0";
  const rotateY = tilt.hovered ? (tilt.x * 5).toFixed(2) : "0";
  const imgX = tilt.hovered ? (-tilt.x * 8).toFixed(2) : "0";
  const imgY = tilt.hovered ? (-tilt.y * 8).toFixed(2) : "0";

  return (
    <Link
      to={`/services/${item.slug}`}
      aria-label={`Explore ${item.title}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F8FB] transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform hover:border-[#059669]/40 hover:shadow-[0_22px_50px_-12px_rgba(11,37,89,0.14)] ${item.colSpan}`}
    >
      {/* Top Visual Stage: clean, unobstructed artwork */}
      <div className={`relative w-full overflow-hidden bg-[#F4F8FB] ${item.stageHeight}`}>
        <img
          src={item.image}
          alt={`${item.title} — ${item.hook}`}
          loading="lazy"
          decoding="async"
          style={{
            transform: `translate3d(${imgX}px, ${imgY}px, 0) scale(${tilt.hovered ? 1.04 : 1})`,
          }}
          className={`h-full w-full ${item.objectFitClass ?? "object-cover object-center"} transition-transform duration-500 ease-out will-change-transform`}
        />
      </div>

      {/* Bottom Content Area: solid white footer for razor-sharp typography */}
      <div className="flex flex-1 flex-col border-t border-[#E2E8F0] bg-white p-5 sm:p-6">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setPinned((prev) => !prev);
          }}
          aria-pressed={pinned}
          className={`mb-3 inline-flex self-start items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-tight transition-all duration-300 ${
            pinned
              ? "border-[#059669] bg-[#0B2559] text-white"
              : "border-[#E2E8F0] bg-[#FAFBFD] text-[#0B2559] group-hover:border-[#059669]/45 group-hover:bg-[#F4F8FB]"
          }`}
        >
          {item.isLive ? (
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
            </span>
          ) : (
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                pinned ? "bg-[#34D399]" : "bg-[#059669]"
              }`}
            />
          )}
          <span>{pinned ? item.badgeDetail : item.badge}</span>
        </button>

        <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0B2559] sm:text-[22px]">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-600">{item.hook}</p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-extrabold text-[#059669]">
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function Services() {
  return (
    <Section id="services" className="bg-[#FFFFFF] pt-16 pb-10 sm:pt-20 sm:pb-12 lg:pt-24 lg:pb-14">
      <div className="mb-8 max-w-3xl sm:mb-10">
        <p className="section-kicker">What We Do</p>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B2559] sm:text-5xl">
          Digital Solutions Built to Grow Your Business
        </h2>
        <p className="mt-4 text-base font-medium leading-7 text-slate-600">
          We build WhatsApp automation, local Google Maps visibility, high-speed websites, POS billing, and custom CRM
          systems that help businesses capture leads, serve faster, and scale with confidence.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {bentoServices.map((item) => (
          <LivingBentoCard key={item.slug} item={item} />
        ))}
      </div>

      <div className="mt-7">
        <Button asChild variant="secondary">
          <Link to="/services">
            View All Services <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    </Section>
  );
}
