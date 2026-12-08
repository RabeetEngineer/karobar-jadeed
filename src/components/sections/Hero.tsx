import { ArrowRight, Check, ChevronDown, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { industryOptions, type IndustryId } from "@/components/hero/heroIndustries";
import { contact } from "@/config/contact";

const HERO_IMAGE = "/images/hero-executive-desk.webp";

const trustItems = ["Fast Launch", "Simple to Use", "Direct WhatsApp Support"];

export function Hero() {
  const [selectedIndustryId, setSelectedIndustryId] = useState<IndustryId>("all");
  const prefersReducedMotion = useReducedMotion();

  const selectedIndustry =
    industryOptions.find((item) => item.id === selectedIndustryId) ?? industryOptions[0];

  const dynamicWhatsappHref = `${contact.whatsappBaseUrl}?text=${encodeURIComponent(
    selectedIndustry.whatsappText,
  )}`;

  return (
    <section id="home" className="bg-white">
      {/* Full-Bleed Editorial Hero Stage */}
      <div className="relative flex min-h-[580px] items-center overflow-hidden bg-white pb-10 pt-28 lg:min-h-[620px] lg:pb-12 lg:pt-32">
        {/* Desktop Full-Bleed Background Photo Layer */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
          <img
            src={HERO_IMAGE}
            alt="Karobar Jadeed executive business systems desk with dashboard, WhatsApp automation, QR stand, and POS"
            width={1600}
            height={1000}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-right"
          />
          {/* Precision Horizontal Contrast Veil for AAA readability on left while keeping laptop & phone crystal clear */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 via-38% to-transparent to-62%" />
          {/* Subtle Bottom Fade into the 4-Tab Showcase */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        {/* Left-Aligned Conversion Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
            className="w-full lg:max-w-[54%]"
          >
            {/* Bold Deep Navy Headline */}
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0B2559] sm:text-5xl lg:text-[54px]">
              Websites, <span className="text-[#059669]">WhatsApp AI</span> &amp; Software That Grow Your Business.
            </h1>

            {/* Layman-Friendly Subheadline */}
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
              We build fast websites, automated WhatsApp replies, easy shop billing software, and Google Maps rankings
              — so you win more customers with less manual work.
            </p>

            {/* Elevated Pill Action Bar: Niche Selector + WhatsApp CTA */}
            <div className="mt-7 max-w-xl">
              <div className="flex flex-col items-stretch gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-lg shadow-[#0B2559]/5 sm:flex-row sm:items-center sm:rounded-full">
                <div className="relative flex-1">
                  <label htmlFor="hero-industry-select" className="sr-only">
                    Select Your Industry
                  </label>
                  <select
                    id="hero-industry-select"
                    value={selectedIndustryId}
                    onChange={(e) => setSelectedIndustryId(e.target.value as IndustryId)}
                    className="min-h-[48px] w-full cursor-pointer appearance-none rounded-xl bg-[#F4F8FB] pl-4 pr-10 text-sm font-bold text-[#0B2559] outline-none transition focus:ring-2 focus:ring-[#059669]/30 sm:rounded-full"
                  >
                    {industryOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2559]/70"
                  />
                </div>

                <a
                  href={dynamicWhatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(5,150,105,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:rounded-full sm:px-6"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>WhatsApp {contact.phoneDisplay}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </a>
              </div>
            </div>

            {/* Quick Trust Row */}
            <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-bold text-[#0B2559] sm:text-sm">
              {trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#059669]/12 text-[#059669]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Mobile & Tablet Editorial Photo Card (Never Behind Text) */}
          <div className="mt-8 lg:hidden">
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F8FB] shadow-md">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={HERO_IMAGE}
                  alt="Karobar Jadeed executive business systems desk with dashboard, WhatsApp, QR stand, and POS"
                  width={1600}
                  height={1000}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-right"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Non-Obstructive Floating Proof Badge (Desktop Bottom-Right, clear of floating WhatsApp icon) */}
        <div className="absolute bottom-8 right-24 z-10 hidden items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-md lg:flex">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#059669]" />
          </span>
          <span className="text-xs font-extrabold tracking-tight text-[#0B2559]">
            Live Business Systems &bull; Web, WhatsApp &amp; POS
          </span>
        </div>
      </div>
    </section>
  );
}
