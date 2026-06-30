"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@/src/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:  "The level of care and technical knowledge at PAS is unlike anything I've experienced at other service centres. My 911 has never run better.",
    author: "Arjun Mehta",
    role:   "Porsche 911 Owner",
    rating: 5,
  },
  {
    quote:  "They sourced an OEM part in 48 hours that three other workshops couldn't find in two weeks. Unmatched network and expertise.",
    author: "Priya Nair",
    role:   "BMW M5 Owner",
    rating: 5,
  },
  {
    quote:  "Complete transparency from inspection to invoice. No surprises, no upselling — just honest, premium service. My go-to for the Range Rover.",
    author: "Rahul Sinha",
    role:   "Range Rover Owner",
    rating: 5,
  },
] as const;

export default function TestimonialsSection() {
  const scopeRef = useGsap<HTMLElement>(() => {
    gsap.fromTo(
      ".testimonials-heading",
      { y: 28, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: "expo.out",
        scrollTrigger: { trigger: ".testimonials-heading", start: "top 86%" },
      }
    );

    gsap.fromTo(
      ".testimonial-card",
      { y: 44, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.85, ease: "expo.out", stagger: 0.15,
        scrollTrigger: { trigger: ".testimonials-grid", start: "top 82%" },
      }
    );
  }, []);

  return (
    <section ref={scopeRef} className="bg-[#060606] py-28 md:py-40" id="testimonials">
      <div className="mx-auto max-w-7xl px-6 md:px-12">

        {/* Header */}
        <div className="testimonials-heading mb-20 opacity-0">
          <span className="eyebrow">Testimonials</span>
          <h2 className="mt-5 max-w-lg font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[#F2F2F2] md:text-[2.6rem]">
            Trusted by Drivers<br />Who Demand More
          </h2>
        </div>

        {/* Cards */}
        <div className="testimonials-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map(({ quote, author, role, rating }, idx) => (
            <figure
              key={author}
              className="testimonial-card group relative flex flex-col gap-0 overflow-hidden opacity-0"
              style={{
                background: "#0D0D0D",
                border: "1px solid rgba(212,175,55,0.1)",
                boxShadow: "0 1px 0 0 rgba(212,175,55,0.04), inset 0 1px 0 0 rgba(255,255,255,0.015)",
                transition: "border-color 0.5s ease, box-shadow 0.5s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.28)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 48px rgba(0,0,0,0.4), 0 1px 0 0 rgba(212,175,55,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(212,175,55,0.1)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 0 0 rgba(212,175,55,0.04), inset 0 1px 0 0 rgba(255,255,255,0.015)";
              }}
            >
              {/* Gold top accent — full width gradient */}
              <div
                aria-hidden
                className="h-px w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }}
              />

              <div className="flex flex-col gap-6 p-9">
                {/* Stars */}
                <div className="flex gap-[3px]" aria-label={`${rating} out of 5 stars`}>
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i} className="text-[#D4AF37]" style={{ fontSize: "11px" }} aria-hidden>★</span>
                  ))}
                </div>

                {/* Large decorative quote mark */}
                <div
                  aria-hidden
                  className="font-display leading-none select-none"
                  style={{ fontSize: "3.5rem", color: "rgba(212,175,55,0.1)", lineHeight: 1, marginTop: "-0.5rem" }}
                >
                  "
                </div>

                <blockquote className="font-body text-[13px] leading-[1.85] text-[#808080] transition-colors duration-300 group-hover:text-[#9A9A9A]">
                  {quote}
                </blockquote>

                <figcaption
                  className="mt-auto pt-7"
                  style={{ borderTop: "1px solid rgba(212,175,55,0.07)" }}
                >
                  <p className="font-display text-[10px] font-medium uppercase tracking-[0.18em] text-[#E8E8E8]">
                    {author}
                  </p>
                  <p className="mt-1.5 font-body text-[11px] tracking-wide text-[#404040]">{role}</p>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>

        {/* Subtle bottom attribution */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-12" style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.2))" }} aria-hidden />
          <p className="font-body text-[10px] uppercase tracking-[0.3em] text-[#282828]">Verified Reviews</p>
          <div className="h-px w-12" style={{ background: "linear-gradient(to left, transparent, rgba(212,175,55,0.2))" }} aria-hidden />
        </div>
      </div>
    </section>
  );
}