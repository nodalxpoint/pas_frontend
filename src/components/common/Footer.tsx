import Link from "next/link";

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Shop",     href: "/shop" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];

const LEGAL = [
  { label: "Privacy Policy",   href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[rgba(212,175,55,0.12)] bg-[#0B0B0B] overflow-hidden">
      {/* Subtle Bottom Ambient Backdrop Reflection */}
      <div 
        className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[500px] -translate-x-1/2 rounded-full opacity-35"
        style={{
          background: "radial-gradient(circle at center, rgba(212,175,55,0.04) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-6 py-20 md:px-12 md:py-24">
        {/* Core Layout Grid System */}
        <div className="grid grid-cols-1 gap-16 sm:grid-cols-3 lg:grid-cols-5">
          
          {/* BRAND AND EDITORIAL STATEMENT MODULE */}
          <div className="sm:col-span-1 lg:col-span-2">
            <span className="font-display text-2xl font-bold tracking-[0.3em] text-[#D4AF37]">
              PAS
            </span>
            <p className="mt-6 max-w-sm font-body text-[13px] font-light leading-[1.8] tracking-wide text-[#B0B0B0]">
              Engineering absolute performance and elite automotive tailoring for discerning connoisseurs who demand uncompromising computational precision and aesthetic excellence.
            </p>
            <div className="mt-8 h-px w-12 bg-gradient-to-r from-[#D4AF37]/40 to-transparent" />
          </div>

          {/* REUSABLE NAVIGATION MATRIX SYSTEM */}
          <div>
            <h4 className="font-display text-[10px] font-semibold uppercase tracking-[0.35em] text-[#F8F6F2]/50">
              Navigation Matrix
            </h4>
            <ul className="mt-6 space-y-4" role="list">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group relative inline-block font-body text-[13px] font-normal tracking-wide text-[#B0B0B0] transition-colors duration-300 hover:text-[#D4AF37]"
                  >
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                      {l.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* HIGH-END INTERACTIVE CONTACT SHELL */}
          <div>
            <h4 className="font-display text-[10px] font-semibold uppercase tracking-[0.35em] text-[#F8F6F2]/50">
              Communications
            </h4>
            <ul className="mt-6 space-y-4" role="list">
              <li>
                <a
                  href="tel:+910000000000"
                  className="group block font-body text-[13px] font-normal tracking-wide text-[#B0B0B0] transition-colors duration-300 hover:text-[#D4AF37]"
                >
                  <span className="block transition-transform duration-300 group-hover:translate-x-1">
                    +91 00000 00000
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@pas-cars.com"
                  className="group block font-body text-[13px] font-normal tracking-wide text-[#B0B0B0] transition-colors duration-300 hover:text-[#D4AF37]"
                >
                  <span className="block transition-transform duration-300 group-hover:translate-x-1">
                    support@pas-cars.com
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* SIGNATURE ACCENT MARKING BRAND EMBLEM */}
          <div className="flex items-start justify-start lg:justify-end">
            <div className="border border-[rgba(212,175,55,0.2)] bg-[#141414] px-5 py-4 text-center shadow-2xl backdrop-blur-md">
              <span className="block font-display text-[9px] font-medium uppercase tracking-[0.45em] text-[#D4AF37]">
                Est. 2024
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM METADATA BAR AND COMPLIANCE MARGINS */}
        <div className="mt-20 flex flex-col items-start gap-6 border-t border-[rgba(212,175,55,0.08)] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-[11px] font-normal tracking-wide text-[#666666]">
            &copy; {new Date().getFullYear()} PAS &mdash; Premium Automotive Solutions. Formulated with elite computational architectural specifications.
          </p>
          <div className="flex gap-6">
            {LEGAL.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-[11px] font-normal tracking-wide text-[#666666] transition-colors duration-300 hover:text-[#B0B0B0]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}