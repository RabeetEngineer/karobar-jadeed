import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SEO, baseSchemas, breadcrumbSchema } from "@/components/seo/SEO";
import { contact } from "@/config/contact";
import { industries } from "@/data/industries";

const categoryLabelMap: Record<string, string> = {
  "clinics-healthcare": "Healthcare",
  "online-quran-academies": "Quran Education",
  "schools-institutes": "Schools & Institutes",
  "restaurants-cafes": "Restaurants & Cafes",
  "real-estate": "Real Estate",
  "ecommerce-stores": "Ecommerce Stores",
  "travel-agencies": "Travel & Umrah",
  "service-businesses": "Service Businesses",
  "gyms-fitness": "Gyms & Fitness",
  "salons-beauty": "Salons & Beauty",
  "legal-consultants": "Legal & Consultants",
  "super-stores": "Super Stores & POS",
  "small-businesses": "Small Businesses",
};

const outcomeSummaryMap: Record<string, string> = {
  "clinics-healthcare": "Online appointments, WhatsApp reminders, and a patient CRM so no inquiry slips through.",
  "online-quran-academies": "Trial class booking, timezone-aware follow-ups, and a student CRM for families worldwide.",
  "schools-institutes": "Admission inquiry forms, parent updates, and organized student records in one system.",
  "restaurants-cafes": "Digital menus, WhatsApp orders, and table reservations that keep customers coming back.",
  "real-estate": "Property listings, instant lead capture, and follow-up pipelines that close more deals.",
  "ecommerce-stores": "A fast online store with WhatsApp ordering and order updates that build buyer trust.",
  "travel-agencies": "Tour and Umrah package pages, instant WhatsApp inquiries, and organized booking follow-ups.",
  "service-businesses": "Fast quote requests, local Google Maps visibility, and automated customer follow-ups.",
  "gyms-fitness": "Trial pass bookings, WhatsApp renewal reminders, and simple member tracking.",
  "salons-beauty": "Easy appointment booking, WhatsApp confirmations, and repeat-visit reminders.",
  "legal-consultants": "Credible service pages, consultation booking, and organized client intake records.",
  "super-stores": "Fast 3-second shop billing, automatic stock tracking, and daily cash control.",
};

export function IndustriesIndexPage() {
  const gridIndustries = industries.filter((item) => item.slug !== "small-businesses").slice(0, 12);
  const smallBusiness = industries.find((item) => item.slug === "small-businesses");

  return (
    <main className="bg-[#F4F8FB]">
      <SEO
        title="Industries | Business Systems for Clinics, Schools, Restaurants & More"
        description="Explore industry-specific digital solutions from Karobar Jadeed for clinics, schools, restaurants, travel agencies, real estate, ecommerce, salons, gyms, and small businesses."
        canonicalPath="/industries"
        jsonLd={[
          ...baseSchemas(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />

      <section className="container-page pb-20 pt-24 sm:pt-28">
        <Breadcrumbs items={[{ label: "Industries", href: "/industries" }]} />

        <div className="mb-7 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="section-kicker">Industries</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B2559] sm:text-4xl lg:text-[42px]">
              Digital Systems Built Around Your Business
            </h1>
          </div>

          <div className="flex flex-col items-start lg:col-span-5 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-bold text-[#0B2559] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
              13 Ready-to-Launch Business Setups
            </span>
            <p className="mt-2.5 text-sm font-medium leading-6 text-slate-600 sm:text-base lg:text-right">
              Websites, WhatsApp automation, and billing systems tailored to how your industry wins and serves
              customers.
            </p>
          </div>
        </div>

        {/* Featured Full-Width Horizontal Spotlight Banner (Small Businesses) */}
        {smallBusiness && (
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_18px_40px_-16px_rgba(11,37,89,0.10)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F8FB] lg:col-span-5 lg:aspect-auto lg:min-h-[290px]">
                <img
                  src={smallBusiness.image}
                  alt="Small business digital system"
                  width={1200}
                  height={900}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>

              <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-8">
                <span className="inline-flex self-start items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F4F8FB] px-3 py-1 text-xs font-bold text-[#0B2559]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                  Small Businesses &amp; Local Shops
                </span>

                <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#0B2559] sm:text-3xl">
                  Running a Local Shop or Growing Business?
                </h2>

                <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-slate-600">
                  Start small with one practical system—a fast website, Google Maps profile, WhatsApp auto-replies, or
                  simple shop billing—and expand smoothly as your orders grow.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to={`/industries/${smallBusiness.slug}`}
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-6 text-sm font-bold text-white transition-colors hover:bg-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 active:scale-[0.99] sm:text-base"
                  >
                    Explore Small Business Setup
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </Link>

                  <a
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0B2559] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0B2559]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2559] focus-visible:ring-offset-2 active:scale-[0.99] sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Balanced 12-Card 3-Column Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {gridIndustries.map((industry) => {
            const category = categoryLabelMap[industry.slug] ?? industry.title;
            const summary = outcomeSummaryMap[industry.slug] ?? industry.solution;

            return (
              <Link
                key={industry.slug}
                to={`/industries/${industry.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#059669]/40 hover:shadow-[0_20px_40px_-12px_rgba(11,37,89,0.12)] active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {/* Clean Edge-to-Edge Visual Stage (Zero Dark Overlay) */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F8FB]">
                  <img
                    src={industry.image}
                    alt={`${industry.title} digital system`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                {/* Solid White Content Body */}
                <div className="flex flex-1 flex-col justify-between border-t border-[#E2E8F0]/70 bg-white p-5 sm:p-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F4F8FB] px-2.5 py-1 text-xs font-bold text-[#0B2559]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                      {category}
                    </span>
                    <h2 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#0B2559]">
                      {industry.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{summary}</p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-[#059669]">
                    Explore System
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
