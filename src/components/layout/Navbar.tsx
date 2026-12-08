import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "@/components/brand/Logo";
import { contact } from "@/config/contact";
import { industries } from "@/data/industries";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";

const trailingNavItems = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          "container-page relative flex h-[72px] items-center justify-between gap-3 rounded-2xl border border-slate-200/[0.85] bg-white/[0.88] px-4 backdrop-blur-md transition-all duration-300 sm:rounded-full sm:px-6",
          scrolled
            ? "shadow-[0_14px_40px_rgba(11,37,89,0.10)]"
            : "shadow-[0_8px_28px_rgba(11,37,89,0.06)]",
        )}
      >
        <Logo variant="navbar" />

        <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              cn(
                "rounded-full px-3 py-2 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]",
                isActive && "bg-emerald-50/90 font-bold text-[#059669]",
              )
            }
          >
            Home
          </NavLink>

          <div className="group relative">
            <NavLink
              to="/services"
              className={({ isActive }) =>
                cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]",
                  isActive && "bg-emerald-50/90 font-bold text-[#059669]",
                )
              }
            >
              Services <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
            </NavLink>
            <div className="invisible absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-3 shadow-[0_20px_50px_rgba(11,37,89,0.12)]">
                <div className="grid grid-cols-2 gap-1.5">
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="flex items-center gap-3 rounded-2xl p-2.5 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-[#059669]">
                        <service.icon className="h-4 w-4" />
                      </span>
                      <span className="leading-snug">{service.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="group relative">
            <NavLink
              to="/industries"
              className={({ isActive }) =>
                cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]",
                  isActive && "bg-emerald-50/90 font-bold text-[#059669]",
                )
              }
            >
              Industries <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
            </NavLink>
            <div className="invisible absolute left-1/2 top-full z-50 w-[620px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-3 shadow-[0_20px_50px_rgba(11,37,89,0.12)]">
                <div className="grid grid-cols-3 gap-1.5">
                  {industries.map((industry) => (
                    <Link
                      key={industry.slug}
                      to={`/industries/${industry.slug}`}
                      className="rounded-2xl p-2.5 text-sm font-semibold leading-5 text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]"
                    >
                      {industry.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {trailingNavItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3 py-2 text-sm font-semibold text-[#0B2559] transition-colors hover:bg-[#F4F8FB] hover:text-[#059669]",
                  isActive && "bg-emerald-50/90 font-bold text-[#059669]",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={contact.whatsappBaseUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F8FB] px-3.5 py-2 text-xs font-bold text-[#0B2559] transition-colors hover:border-[#059669]/40 hover:bg-emerald-50 hover:text-[#059669] xl:text-sm"
            aria-label="WhatsApp Karobar Jadeed at 0311-6343478"
          >
            <Phone className="h-3.5 w-3.5 text-[#059669]" />
            <span>{contact.phoneDisplay}</span>
          </a>

          <Link
            to="/contact"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#059669] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(5,150,105,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857]"
          >
            <span>Book Free Audit</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B2559] transition-colors hover:bg-[#F4F8FB] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "mx-auto mt-2 max-w-[1536px] grid overflow-hidden rounded-2xl border border-slate-200/[0.85] bg-white/[0.96] shadow-[0_20px_50px_rgba(11,37,89,0.12)] backdrop-blur-md transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] border-transparent opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-1.5 p-4" aria-label="Mobile navigation">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0B2559] hover:bg-[#F4F8FB]"
            >
              Home
            </Link>

            <div className="rounded-xl bg-[#F4F8FB] p-3">
              <Link
                to="/services"
                onClick={() => setOpen(false)}
                className="block px-1.5 py-1 text-sm font-bold text-[#0B2559]"
              >
                Services
              </Link>
              <div className="mt-1 grid gap-0.5 sm:grid-cols-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-[#059669]"
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#F4F8FB] p-3">
              <Link
                to="/industries"
                onClick={() => setOpen(false)}
                className="block px-1.5 py-1 text-sm font-bold text-[#0B2559]"
              >
                Industries
              </Link>
              <div className="mt-1 grid gap-0.5 sm:grid-cols-2">
                {industries.map((industry) => (
                  <Link
                    key={industry.slug}
                    to={`/industries/${industry.slug}`}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-white hover:text-[#059669]"
                  >
                    {industry.title}
                  </Link>
                ))}
              </div>
            </div>

            {trailingNavItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#0B2559] hover:bg-[#F4F8FB]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-2 grid gap-2 border-t border-slate-200/80 pt-3 sm:grid-cols-2">
              <a
                href={contact.whatsappBaseUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-[#F4F8FB] px-4 py-2.5 text-sm font-bold text-[#0B2559]"
              >
                <Phone className="h-4 w-4 text-[#059669]" />
                {contact.phoneDisplay}
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] px-4 py-2.5 text-sm font-bold text-white"
              >
                Book Free Audit
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
