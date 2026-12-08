import {
  ArrowRight,
  CalendarCheck2,
  LayoutDashboard,
  MessageCircle,
  MessageSquare,
  ShoppingCart,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SEO, baseSchemas, breadcrumbSchema } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { contact } from "@/config/contact";

const flagshipBento = [
  {
    title: "WhatsApp AI & 24/7 Automation",
    hook: "Never Miss a Customer Inquiry—Day or Night",
    badge: "Auto-Reply in 3s • Instant Booking",
    image: "/images/services/whatsapp-ai-automation-3d.webp",
    slug: "whatsapp-automation",
    colSpan: "md:col-span-7",
    stageHeight: "aspect-[16/9] md:aspect-auto md:h-72",
    isLive: true,
  },
  {
    title: "Local SEO & Google Maps",
    hook: "Show Up #1 When Nearby Customers Search",
    badge: "#1 Map Pack • 5.0★ Trust",
    image: "/images/services/local-seo-maps-3d.webp",
    slug: "seo-google-business-profile",
    colSpan: "md:col-span-5",
    stageHeight: "aspect-[16/9] md:aspect-auto md:h-72",
    objectFitClass: "object-contain bg-[#F4F8FB]",
  },
  {
    title: "Websites & Web Apps",
    hook: "Fast Online Store & 24/7 Booking System",
    badge: "0.8s Fast Load • Online Orders",
    image: "/images/services/websites-web-apps-3d.webp",
    slug: "website-development",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
  {
    title: "POS & Smart Shop Billing",
    hook: "3-Second Billing, Auto Stock & Daily Cash Control",
    badge: "Fast Bill • Stock Synced",
    image: "/images/services/pos-shop-billing-3d.webp",
    slug: "custom-software-development",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
  {
    title: "Custom Software & CRM",
    hook: "Your Entire Business Organized on One Screen",
    badge: "Zero Paperwork • Full Control",
    image: "/images/services/custom-software-crm-3d.webp",
    slug: "crm-lead-management",
    colSpan: "md:col-span-4",
    stageHeight: "aspect-[4/3]",
  },
];

type SpecializedService = {
  description: string;
  icon: LucideIcon;
  slug: string;
  title: string;
};

const specializedServices: SpecializedService[] = [
  {
    title: "AI Chatbots",
    description: "Answer common customer questions and capture inquiries automatically—day or night.",
    slug: "ai-chatbot-development",
    icon: MessageSquare,
  },
  {
    title: "Ecommerce Stores",
    description: "Sell your products online with a clean catalog and simple WhatsApp or checkout orders.",
    slug: "ecommerce-development",
    icon: ShoppingCart,
  },
  {
    title: "SaaS Platforms",
    description: "Turn your software idea into a subscription product with user accounts and dashboards.",
    slug: "saas-development",
    icon: LayoutDashboard,
  },
  {
    title: "Mobile Apps",
    description: "Give your customers or staff fast mobile access for bookings, orders, and daily work.",
    slug: "mobile-app-development",
    icon: Smartphone,
  },
];

export function ServicesIndexPage() {
  return (
    <main className="bg-[#FAFBFD]">
      <SEO
        title="Services | Website Development, AI Automation, CRM & Software"
        description="Explore Karobar Jadeed services including website development, AI chatbots, WhatsApp automation, CRM, SaaS, ecommerce, SEO, and custom software."
        canonicalPath="/services"
        jsonLd={[...baseSchemas(), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]}
      />

      <section className="container-page pb-16 pt-24 sm:pt-28">
        <Breadcrumbs items={[{ label: "Services", href: "/services" }]} />

        <div className="mb-7 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="section-kicker">Services</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B2559] sm:text-4xl lg:text-[42px]">
              Smart Systems That Grow Your Business
            </h1>
          </div>

          <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-bold text-[#0B2559] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              5 Core Growth Systems &bull; Fast Launch
            </span>
            <p className="mt-2.5 text-sm font-medium leading-6 text-slate-600 sm:text-base lg:text-right">
              Whether you run a shop, clinic, salon, or company—pick the exact system to win more customers and save
              hours every day.
            </p>
          </div>
        </div>

        {/* Centerpiece: 5 Core Growth Systems Bento */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold tracking-tight text-[#0B2559] sm:text-xl">
              Core Growth Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {flagshipBento.map((item) => (
              <Link
                key={item.title}
                to={`/services/${item.slug}`}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F8FB] transition-[border-color,box-shadow] duration-300 hover:border-[#059669]/40 hover:shadow-[0_20px_45px_-12px_rgba(11,37,89,0.12)] ${item.colSpan}`}
              >
                <div className={`relative w-full overflow-hidden bg-[#F4F8FB] ${item.stageHeight}`}>
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.hook}`}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${item.objectFitClass ?? "object-cover object-center"} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-[#E2E8F0] bg-white p-5 sm:p-6">
                  <span className="mb-3 inline-flex self-start items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-1 text-xs font-bold text-[#0B2559]">
                    {item.isLive ? (
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]" />
                      </span>
                    ) : (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#059669]" />
                    )}
                    <span>{item.badge}</span>
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight text-[#0B2559]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-600">{item.hook}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-extrabold text-[#059669]">
                    Explore
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Additional Specialized Services (Clean 2-Column Grid) */}
        <div className="mt-14">
          <h2 className="mb-5 font-display text-xl font-extrabold tracking-tight text-[#0B2559] sm:text-2xl">
            More Ways We Help Your Business
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {specializedServices.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-[#059669]/45 hover:shadow-[0_18px_40px_-14px_rgba(11,37,89,0.12)]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#E2E8F0] bg-[#F4F8FB] text-[#0B2559] transition-colors group-hover:border-[#059669]/30 group-hover:text-[#059669]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-[#0B2559]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium leading-6 text-slate-600">{service.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#059669]">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Conversion Banner */}
        <div className="mt-14 rounded-2xl border border-[#E2E8F0] bg-[#F4F8FB] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#059669]">
                Free Business Systems Audit
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0B2559] sm:text-3xl">
                Not sure which service fits? Book a Free Audit / WhatsApp Us
              </h2>
              <p className="mt-2.5 text-sm font-medium leading-6 text-slate-600 sm:text-base">
                Tell us how your business currently handles inquiries, bookings, or billing—we will map out the fastest
                way to automate and grow.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="bg-[#059669] text-white hover:bg-[#047857]">
                <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="border border-[#E2E8F0] bg-[#FFFFFF] text-[#0B2559] hover:border-[#0B2559]/30 hover:bg-[#FAFBFD]"
              >
                <Link to="/contact">
                  <CalendarCheck2 className="h-4 w-4 text-[#059669]" />
                  Book a Free Audit
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
