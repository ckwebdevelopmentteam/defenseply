"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/data/company";

export function Footer() {
  const pathname = usePathname();

  if (pathname === "/contact-us" || pathname?.startsWith("/contact-us")) {
    return null;
  }

  return (
    <footer className="w-full bg-[#000000] text-white overflow-hidden border-t border-white/10 px-6 sm:px-10 lg:px-14 xl:px-16 pt-10 sm:pt-12 pb-6">
      <div className="w-full">
        
        {/* ── Top Watermark: Cleanly Aligned DEFENSEPLY Spanning Exactly Left to Right ── */}
        <div className="w-full select-none pointer-events-none overflow-hidden mb-6 sm:mb-8 lg:mb-9">
          <h2 className="sr-only">DefensePly</h2>
          <svg
            viewBox="0 0 1000 115"
            className="w-full h-auto block select-none pointer-events-none text-[#181a20]"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <text
              x="0"
              y="98"
              fill="currentColor"
              fontWeight="900"
              fontSize="138"
              textLength="1000"
              lengthAdjust="spacing"
              fontFamily="var(--font-sans), system-ui, -apple-system, sans-serif"
            >
              DEFENSEPLY
            </text>
          </svg>
        </div>

        {/* ── Middle: 5 Columns with Vertical Dividers ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 lg:gap-y-0 items-stretch">
          
          {/* 1. Brand, Overview & Corporate Headquarters (3 cols) */}
          <div className="lg:col-span-3 lg:border-r lg:border-white/10 lg:pr-7 xl:pr-8 flex flex-col items-start">
            <Link href="/" aria-label={`${company.name} home`} className="block mb-5">
              <img
                src="/assets/defenseply-logo-dark.png"
                alt={company.name}
                className="w-[88px] sm:w-[96px] h-auto invert brightness-200"
              />
            </Link>

            <p className="text-[12.5px] sm:text-[13px] leading-[1.65] text-white/60 mb-5 max-w-[280px]">
              Advanced WPC and cellular PVC composite solutions engineered for sustainable modern architecture.
            </p>

            <h4 className="text-[13px] font-semibold text-white mb-1.5">
              Corporate Headquarters
            </h4>

            <address className="text-sm leading-[1.6] not-italic text-white/60 mb-4">
              <strong className="font-semibold text-white">{company.name}</strong>
              <br />
              {company.address[0]}<br />
              {company.address[1]}
            </address>

            <div className="mb-5 flex flex-col items-start gap-2 text-sm text-white/70">
              {company.phones.map((phone) => (
                <a key={phone.href} href={phone.href} className="hover:text-white">
                  <span className="whitespace-nowrap">{phone.number}</span>
                  <span className="sr-only"> ({phone.label})</span>
                </a>
              ))}
              <a href={company.emailHref} className="break-all hover:text-white">{company.email}</a>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
              <a href={company.mapsHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">Get directions</a>
            </div>

            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[3px] bg-[#135928] hover:bg-[#186a30] text-white text-[11px] sm:text-[11.5px] font-semibold tracking-[0.08em] uppercase transition-colors"
            >
              <span>CONTACT HEADQUARTERS</span>
              <span className="text-sm">→</span>
            </Link>
          </div>

          {/* 2. Corporate (2 cols) */}
          <div className="lg:col-span-2 lg:border-r lg:border-white/10 lg:px-6 xl:px-7 flex flex-col items-start">
            <div className="w-5 h-[2px] bg-[#d4af37] mb-2.5" />
            <h3 className="text-[14.5px] font-semibold text-white tracking-tight mb-5">
              Corporate
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "Corporate Governance", href: "/about" },
                { name: "Board of Directors", href: "/about" },
                { name: "Sustainability & ESG", href: "/about" },
                { name: "Careers & Human Capital", href: "/contact-us" },
              ].map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-[12.5px] sm:text-[13px] text-white/60 hover:text-white transition-colors duration-200 leading-snug"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Divisions & Media (2 cols) */}
          <div className="lg:col-span-2 lg:border-r lg:border-white/10 lg:px-6 xl:px-7 flex flex-col items-start">
            <div className="w-5 h-[2px] bg-[#d4af37] mb-2.5" />
            <h3 className="text-[14.5px] font-semibold text-white tracking-tight mb-5">
              Divisions &amp; Media
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "Advanced Polymers SBU", href: "/products" },
                { name: "Building Materials SBU", href: "/products" },
                { name: "Global Supply Chain & Trade", href: "/contact-us" },
                { name: "Insights & Perspectives", href: "/#blog" },
              ].map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-[12.5px] sm:text-[13px] text-white/60 hover:text-white transition-colors duration-200 leading-snug"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Infrastructure (2 cols) */}
          <div className="lg:col-span-2 lg:border-r lg:border-white/10 lg:px-6 xl:px-7 flex flex-col items-start">
            <div className="w-5 h-[2px] bg-[#d4af37] mb-2.5" />
            <h3 className="text-[14.5px] font-semibold text-white tracking-tight mb-5">
              Infrastructure
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { name: "KINFRA Industrial Park Plant", href: "/about" },
                { name: "Manufacturing & Connections", href: "/about" },
                { name: "Center of Excellence R&D", href: "/#quality-testing" },
                { name: "Contact Corporate Headquarters", href: "/contact-us" },
              ].map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-[12.5px] sm:text-[13px] text-white/60 hover:text-white transition-colors duration-200 leading-snug"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 5. Backing partners (3 cols) */}
          <div className="lg:col-span-3 lg:pl-7 xl:pl-8 flex flex-col items-start w-full">
            <h4 className="text-[10px] sm:text-[10.5px] font-mono tracking-[0.12em] font-semibold text-white uppercase mb-2">
              OUR BACKING PARTNERS
            </h4>

            <p className="text-[11px] sm:text-[11.5px] text-white/55 leading-relaxed mb-3.5">
              Backed by AP Group and NGH Group. NGH Group brings 40 years of experience in architectural product manufacturing and distribution, primarily plywood.
            </p>

            {/* Badges / Entity buttons matching reference */}
            <div className="w-full flex flex-col gap-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="py-1.5 px-3 rounded-[3px] border border-white/15 bg-white/[0.02] text-center text-[11.5px] font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-default">
                  AP Group
                </div>
                <div className="py-1.5 px-3 rounded-[3px] border border-white/15 bg-white/[0.02] text-center text-[11.5px] font-medium text-white/80 hover:text-white hover:border-white/30 transition-colors cursor-default">
                  NGH Group
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full border-t border-white/10 mt-10 sm:mt-12 pt-5 sm:pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/50">
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>


        </div>

      </div>
    </footer>
  );
}
