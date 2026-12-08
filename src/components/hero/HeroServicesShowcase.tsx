import {
  ArrowRight,
  Check,
  CheckCheck,
  LayoutTemplate,
  MapPin,
  MessageSquareText,
  Monitor,
  Plus,
  RotateCcw,
  Search,
  Smartphone,
  Store,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { type IndustryOption } from "@/components/hero/heroIndustries";
import { cn } from "@/lib/utils";

type TabId = "websites" | "whatsapp" | "billing" | "seo";

const tabs: { id: TabId; label: string; icon: typeof LayoutTemplate }[] = [
  { id: "websites", label: "Websites & Web Apps", icon: LayoutTemplate },
  { id: "whatsapp", label: "WhatsApp AI & CRM", icon: MessageSquareText },
  { id: "billing", label: "Shop Billing & Stock", icon: Store },
  { id: "seo", label: "Local SEO & Maps", icon: MapPin },
];

type BillingPreset = {
  id: string;
  label: string;
  itemName: string;
  amount: number;
  qtyUsed: number;
  stockKey: "panadol" | "oil" | "rice";
};

const billingPresets: BillingPreset[] = [
  {
    id: "bill-1",
    label: "+ Make Bill: Panadol & Syrup (Rs. 850)",
    itemName: "Panadol Extra + Cough Syrup",
    amount: 850,
    qtyUsed: 2,
    stockKey: "panadol",
  },
  {
    id: "bill-2",
    label: "+ Make Bill: Cooking Oil 5L (Rs. 2,650)",
    itemName: "Premium Cooking Oil 5L",
    amount: 2650,
    qtyUsed: 1,
    stockKey: "oil",
  },
  {
    id: "bill-3",
    label: "+ Make Bill: Basmati Rice 5kg (Rs. 1,950)",
    itemName: "Super Basmati Rice 5kg",
    amount: 1950,
    qtyUsed: 1,
    stockKey: "rice",
  },
];

const initialStock = {
  panadol: 48,
  oil: 26,
  rice: 34,
};

type HeroServicesShowcaseProps = {
  industry: IndustryOption;
};

export function HeroServicesShowcase({ industry }: HeroServicesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<TabId>("websites");

  // Tab 1: Website preview state
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const [selectedSlot, setSelectedSlot] = useState<string>(industry.website.slots[0]);
  const [slotConfirmed, setSlotConfirmed] = useState(false);

  // Tab 2: WhatsApp AI & CRM animation state
  const [waStep, setWaStep] = useState<1 | 2 | 3>(1);
  const [waReplaySeed, setWaReplaySeed] = useState(0);

  // Tab 3: Shop Billing & Stock state
  const [todaySale, setTodaySale] = useState(24500);
  const [totalBills, setTotalBills] = useState(18);
  const [stock, setStock] = useState(initialStock);
  const [lastBillItem, setLastBillItem] = useState("Counter ready — tap + Make Bill");

  // Sync website slot when industry changes
  useEffect(() => {
    setSelectedSlot(industry.website.slots[0]);
    setSlotConfirmed(false);
  }, [industry.id, industry.website.slots]);

  // Trigger WhatsApp AI -> CRM sequence when tab is active, industry changes, or replayed
  useEffect(() => {
    if (activeTab !== "whatsapp") return;
    setWaStep(1);
    const typingTimer = window.setTimeout(() => setWaStep(2), 650);
    const replyTimer = window.setTimeout(() => setWaStep(3), 2100);
    return () => {
      window.clearTimeout(typingTimer);
      window.clearTimeout(replyTimer);
    };
  }, [activeTab, industry.id, waReplaySeed]);

  const handleMakeBill = (preset: BillingPreset) => {
    setTodaySale((prev) => prev + preset.amount);
    setTotalBills((prev) => prev + 1);
    setStock((prev) => ({
      ...prev,
      [preset.stockKey]: Math.max(0, prev[preset.stockKey] - preset.qtyUsed),
    }));
    setLastBillItem(`${preset.itemName} — Rs. ${preset.amount.toLocaleString()}`);
  };

  const handleResetBilling = () => {
    setTodaySale(24500);
    setTotalBills(18);
    setStock(initialStock);
    setLastBillItem("Counter ready — tap + Make Bill");
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-3 shadow-[0_24px_70px_rgba(11,37,89,0.08)] backdrop-blur-md sm:p-5 lg:p-6">
      {/* Subtle 1px architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(11, 37, 89, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 37, 89, 0.045) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10">
        {/* 4 Modern Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Core Services Showcase"
          className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200/80 bg-[#F4F8FB]/90 p-1.5 lg:grid-cols-4"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-center text-xs font-bold transition-all duration-200 sm:text-sm",
                  isActive
                    ? "bg-[#059669] text-white shadow-[0_8px_20px_rgba(5,150,105,0.28)]"
                    : "text-[#0B2559]/80 hover:bg-white hover:text-[#0B2559]",
                )}
              >
                <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-white" : "text-[#059669]")} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Panels */}
        <div className="mt-5 sm:mt-6">
          <AnimatePresence mode="wait">
            {activeTab === "websites" && (
              <motion.div
                key={`websites-${industry.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8"
              >
                {/* Left Copy */}
                <div className="min-w-0 space-y-4 px-1 sm:px-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <LayoutTemplate className="h-3.5 w-3.5" />
                    <span>Built for {industry.label}</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#0B2559] sm:text-3xl">
                    High-Converting Websites That Turn Visitors Into Bookings
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    No slow templates. We design fast, mobile-first websites with instant booking cards and WhatsApp
                    lead capture tailored to your exact customers.
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {[
                      "Loads in under 1 second on Pakistani & global mobile networks",
                      "Direct WhatsApp & online slot booking with zero middleman fees",
                      "Clean SEO structure so Google understands every service you offer",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#0B2559]">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-[#059669]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Interactive Browser Frame */}
                <div className="min-w-0">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex rounded-full border border-slate-200 bg-[#F4F8FB] p-1">
                      <button
                        type="button"
                        onClick={() => setDeviceView("desktop")}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition",
                          deviceView === "desktop"
                            ? "bg-white text-[#0B2559] shadow-sm"
                            : "text-slate-500 hover:text-[#0B2559]",
                        )}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeviceView("mobile")}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition",
                          deviceView === "mobile"
                            ? "bg-white text-[#0B2559] shadow-sm"
                            : "text-slate-500 hover:text-[#0B2559]",
                        )}
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                        Mobile
                      </button>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">Live Interactive Preview</span>
                  </div>

                  <div
                    className={cn(
                      "mx-auto overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_36px_rgba(11,37,89,0.08)] transition-all duration-300",
                      deviceView === "mobile" ? "max-w-[330px]" : "w-full",
                    )}
                  >
                    {/* Browser Top Bar */}
                    <div className="flex items-center justify-between border-b border-slate-200 bg-[#F4F8FB] px-3.5 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="mx-3 flex-1 truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 text-center text-[11px] font-semibold text-slate-500">
                        https://{industry.website.domain}
                      </div>
                      <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-[#059669]">
                        SSL
                      </span>
                    </div>

                    {/* Client Website Body */}
                    <div className="p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#0B2559]">
                          {industry.website.brand}
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                          {industry.website.badge}
                        </span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-extrabold leading-snug text-[#0B2559] sm:text-xl">
                        {industry.website.headline}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {industry.website.subtext}
                      </p>

                      {/* Interactive Quick-Booking Card */}
                      <div className="mt-4 rounded-xl border border-slate-200 bg-[#F4F8FB] p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0B2559]">{industry.website.cardTitle}</span>
                          <span className="text-[11px] font-semibold text-[#059669]">Instant Confirmation</span>
                        </div>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {industry.website.slots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => {
                                setSelectedSlot(slot);
                                setSlotConfirmed(false);
                              }}
                              className={cn(
                                "rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition",
                                selectedSlot === slot
                                  ? "border-[#059669] bg-white text-[#059669] shadow-sm"
                                  : "border-slate-200 bg-white/70 text-slate-600 hover:border-slate-300",
                              )}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>

                        <div className="mt-3">
                          {slotConfirmed ? (
                            <div className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-[#059669] ring-1 ring-emerald-200">
                              <span className="flex items-center gap-1.5">
                                <Check className="h-4 w-4 shrink-0" />
                                {industry.website.confirmedNote}
                              </span>
                              <button
                                type="button"
                                onClick={() => setSlotConfirmed(false)}
                                className="shrink-0 underline hover:text-[#047857]"
                              >
                                Reset
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSlotConfirmed(true)}
                              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#059669] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#047857]"
                            >
                              <span>Confirm Instant Slot ({selectedSlot})</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Performance Strip */}
                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] font-bold text-[#0B2559]">
                        <span className="flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-[#059669]" />
                          99/100 Speed
                        </span>
                        <span className="text-slate-300">|</span>
                        <span>Mobile 1st</span>
                        <span className="text-slate-300">|</span>
                        <span>SEO Ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "whatsapp" && (
              <motion.div
                key={`whatsapp-${industry.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8"
              >
                {/* Left 3-Step Visual */}
                <div className="min-w-0 space-y-4 px-1 sm:px-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <MessageSquareText className="h-3.5 w-3.5" />
                    <span>24/7 WhatsApp Automation</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#0B2559] sm:text-3xl">
                    Never Miss a Customer Message — Even at Midnight
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    Your WhatsApp replies accurately in 3 seconds in English or Roman Urdu, answers pricing questions,
                    and saves every customer into your CRM automatically.
                  </p>

                  {/* 3-Step Flow */}
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {[
                      { step: "1. Message", desc: "Customer texts on WhatsApp", active: waStep >= 1 },
                      { step: "2. Auto Reply in 3s", desc: "Accurate price & slot reply", active: waStep >= 2 },
                      { step: "3. Saved CRM", desc: "Lead logged for follow-up", active: waStep >= 3 },
                    ].map((item) => (
                      <div
                        key={item.step}
                        className={cn(
                          "rounded-xl border p-3 transition-all duration-300",
                          item.active
                            ? "border-[#059669]/40 bg-emerald-50/70 shadow-sm"
                            : "border-slate-200 bg-[#F4F8FB]",
                        )}
                      >
                        <p className="text-xs font-extrabold text-[#0B2559]">{item.step}</p>
                        <p className="mt-1 text-[11px] font-medium text-slate-600">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setWaReplaySeed((s) => s + 1)}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B2559] shadow-sm transition hover:border-[#059669]/40 hover:bg-[#F4F8FB] hover:text-[#059669]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Replay Live Demo
                  </button>
                </div>

                {/* Right: WhatsApp Chat + Live CRM Card */}
                <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                  {/* WhatsApp Chat Mockup */}
                  <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F8FB] shadow-[0_14px_36px_rgba(11,37,89,0.08)]">
                    <div className="flex items-center justify-between bg-[#0B2559] px-4 py-3 text-white">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{industry.whatsappDemo.customerName}</p>
                        <p className="text-[11px] text-emerald-300">
                          {waStep === 2 ? "Typing auto-reply..." : "Online • WhatsApp Business"}
                        </p>
                      </div>
                      <span className="rounded-full bg-[#059669] px-2 py-0.5 text-[10px] font-bold text-white">
                        3s Reply
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-3 p-3.5">
                      <div className="max-w-[90%] self-start rounded-2xl rounded-tl-sm border border-slate-200 bg-white p-3 text-xs leading-relaxed text-[#0B2559] shadow-sm">
                        <p>{industry.whatsappDemo.customerMsg}</p>
                        <span className="mt-1 block text-right text-[10px] text-slate-400">10:42 AM</span>
                      </div>

                      {waStep === 2 && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="inline-flex items-center gap-1.5 self-end rounded-2xl rounded-tr-sm bg-emerald-100 px-3.5 py-2.5 text-xs font-semibold text-[#059669]"
                        >
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669] [animation-delay:150ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#059669] [animation-delay:300ms]" />
                        </motion.div>
                      )}

                      {waStep === 3 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="max-w-[92%] self-end rounded-2xl rounded-tr-sm bg-[#059669] p-3 text-xs leading-relaxed text-white shadow-sm"
                        >
                          <p>{industry.whatsappDemo.aiReply}</p>
                          <span className="mt-1 flex items-center justify-end gap-1 text-[10px] text-emerald-100">
                            10:42 AM <CheckCheck className="h-3 w-3" />
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Live CRM Card */}
                  <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_14px_36px_rgba(11,37,89,0.08)]">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                            Live CRM Pipeline
                          </p>
                          <p className="text-sm font-extrabold text-[#0B2559]">Auto-Captured Leads</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#059669]">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#059669]" />
                          Synced
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        <AnimatePresence>
                          {waStep === 3 && (
                            <motion.div
                              initial={{ opacity: 0, x: 18 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[#0B2559]">
                                  {industry.whatsappDemo.customerName}
                                </span>
                                <span className="rounded-full bg-[#059669] px-2 py-0.5 text-[10px] font-bold text-white">
                                  New Lead
                                </span>
                              </div>
                              <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                                {industry.whatsappDemo.customerPhone}
                              </p>
                              <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-[#059669]">
                                <span>{industry.whatsappDemo.crmService}</span>
                                <span>{industry.whatsappDemo.crmStage}</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="rounded-xl border border-slate-100 bg-[#F4F8FB] p-3 opacity-80">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#0B2559]">Saad Mahmood</span>
                            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                              Followed Up
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-500">Yesterday • WhatsApp Inquiry</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl bg-[#0B2559] px-3.5 py-2.5 text-center text-xs font-semibold text-white">
                      {waStep === 3
                        ? "Lead saved to CRM with 0 manual typing"
                        : "Waiting for auto-reply to finish..."}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "billing" && (
              <motion.div
                key="billing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8"
              >
                {/* Left: Shopkeeper-Friendly Controls */}
                <div className="min-w-0 space-y-4 px-1 sm:px-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <Store className="h-3.5 w-3.5" />
                    <span>POS & Inventory Software</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#0B2559] sm:text-3xl">
                    Easy Counter Billing & Live Mobile Report
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    Make fast customer bills at the counter while stock decreases automatically — and check your
                    shop&apos;s daily total sale from anywhere on your phone.
                  </p>

                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Try Live Counter Demo:
                    </p>
                    <div className="flex flex-col gap-2">
                      {billingPresets.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleMakeBill(preset)}
                          className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-bold text-[#0B2559] shadow-sm transition hover:-translate-y-0.5 hover:border-[#059669] hover:bg-emerald-50/50 hover:text-[#059669] sm:text-sm"
                        >
                          <span>{preset.label}</span>
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#059669] text-white">
                            <Plus className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleResetBilling}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold text-slate-500 hover:text-[#0B2559]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Demo Counter
                    </button>
                  </div>
                </div>

                {/* Right: Split Counter Screen + Navy Owner Mobile Phone */}
                <div className="grid min-w-0 gap-4 sm:grid-cols-[1.15fr_0.85fr]">
                  {/* Counter Screen */}
                  <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_14px_36px_rgba(11,37,89,0.08)]">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Shop Counter POS
                          </p>
                          <p className="text-sm font-extrabold text-[#0B2559]">Live Stock Remaining</p>
                        </div>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#059669]">
                          Auto-Sync
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5">
                        {[
                          { name: "Panadol Extra & Syrup", qty: stock.panadol, unit: "packs" },
                          { name: "Cooking Oil 5L Bottle", qty: stock.oil, unit: "bottles" },
                          { name: "Super Basmati Rice 5kg", qty: stock.rice, unit: "bags" },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between rounded-xl border border-slate-100 bg-[#F4F8FB] px-3 py-2.5"
                          >
                            <span className="text-xs font-bold text-[#0B2559]">{row.name}</span>
                            <span
                              className={cn(
                                "rounded-full px-2.5 py-0.5 text-xs font-extrabold",
                                row.qty <= 10 ? "bg-amber-100 text-amber-800" : "bg-white text-[#059669]",
                              )}
                            >
                              {row.qty} {row.unit} left
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">Last Bill Printed</p>
                      <p className="mt-0.5 truncate text-xs font-bold text-[#0B2559]">{lastBillItem}</p>
                    </div>
                  </div>

                  {/* Navy Owner Mobile Phone Card */}
                  <div className="flex flex-col justify-between rounded-2xl bg-[#0B2559] p-4 text-white shadow-[0_18px_40px_rgba(11,37,89,0.22)]">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/15 pb-3">
                        <span className="text-xs font-bold text-emerald-300">Owner Mobile App</span>
                        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      </div>

                      <div className="mt-4">
                        <p className="text-xs font-medium text-slate-300">Today&apos;s Total Sale</p>
                        <p className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                          Rs. {todaySale.toLocaleString()}
                        </p>
                      </div>

                      <div className="mt-4 rounded-xl bg-white/10 p-3">
                        <p className="text-xs font-medium text-slate-300">Total Bills Today</p>
                        <p className="mt-0.5 font-display text-xl font-extrabold text-emerald-300">{totalBills} Bills</p>
                      </div>
                    </div>

                    <p className="mt-4 text-[11px] leading-relaxed text-slate-300">
                      Updates live on your phone the second a bill is made at the shop.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "seo" && (
              <motion.div
                key={`seo-${industry.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8"
              >
                {/* Left Copy */}
                <div className="min-w-0 space-y-4 px-1 sm:px-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-[#059669]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Google Maps & Local Search</span>
                  </div>
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-[#0B2559] sm:text-3xl">
                    Rank Top-3 on Google Maps & Get Daily Organic Calls
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    When nearby customers search for your service on Google, your business appears first with verified
                    reviews, directions, and a one-tap call button.
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {[
                      "Complete Google Business Profile optimization & category setup",
                      "City & neighborhood keyword targeting across Pakistan & abroad",
                      "Steady growth in profile views, phone calls, and direction clicks",
                    ].map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#0B2559]">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-[#059669]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Google Search Bar + #1 Top Ranked Card + Growth Bars */}
                <div className="min-w-0 space-y-3.5">
                  {/* Google Search Bar */}
                  <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <Search className="h-4 w-4 shrink-0 text-[#059669]" />
                    <span className="truncate text-xs font-semibold text-[#0B2559] sm:text-sm">
                      {industry.seoDemo.searchQuery}
                    </span>
                  </div>

                  {/* #1 Top Ranked Card */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_14px_36px_rgba(11,37,89,0.08)] sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="relative mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#059669]">
                          <span className="absolute inset-0 animate-ping rounded-xl bg-emerald-400/25" />
                          <MapPin className="relative h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-[#059669] px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                              #1 Top Ranked
                            </span>
                            <span className="text-xs font-bold text-[#0B2559]">{industry.seoDemo.ratingText}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-extrabold text-[#0B2559] sm:text-lg">
                            {industry.seoDemo.businessName}
                          </h3>
                          <p className="text-xs font-medium text-slate-500">
                            {industry.seoDemo.category} • {industry.seoDemo.location}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Animated Horizontal Growth Bars */}
                    <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                          <span className="text-[#0B2559]">Google Maps Profile Views</span>
                          <span className="text-[#059669]">+185%</span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F8FB]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "88%" }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="h-full rounded-full bg-[#059669]"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                          <span className="text-[#0B2559]">Customer Calls &amp; Directions</span>
                          <span className="text-[#059669]">+140%</span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F8FB]">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "74%" }}
                            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
                            className="h-full rounded-full bg-[#0B2559]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
