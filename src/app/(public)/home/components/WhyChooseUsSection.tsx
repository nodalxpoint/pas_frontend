"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@/src/hooks/useGsap";
import { ShieldCheck, Clock3, Star, Wrench } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon:  ShieldCheck,
    title: "Certified Excellence",
    body:  "Every technician holds manufacturer-level certifications and undergoes continuous training on the latest automotive systems.",
  },
  {
    icon:  Clock3,
    title: "Precision Scheduling",
    body:  "Respect for your time is non-negotiable. We commit to estimated timelines and communicate every step of the process.",
  },
  {
    icon:  Star,
    title: "Genuine Parts Only",
    body:  "We source exclusively from authorised suppliers — no substitutes, no compromises on the quality your vehicle demands.",
  },
  {
    icon:  Wrench,
    title: "Comprehensive Capability",
    body:  "From routine maintenance to complex performance engineering, our facility handles every discipline under one roof.",
  },
] as const;

export default function WhyChooseUsSection() {
  const scopeRef = useGsap<HTMLElement>(() => {
    gsap.fromTo(
      ".wcu-left",
      { x: -50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: ".wcu-left", start: "top 80%" },
      }
    );

    gsap.fromTo(
      ".wcu-item",
      { x: 36, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.75, ease: "expo.out", stagger: 0.13,
        scrollTrigger: { trigger: ".wcu-grid", start: "top 80%" },
      }
    );
  }, []);

  return (
    <section ref={scopeRef} className="bg-[#0A0A0A] py-28 md:py-40" id="why-us">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-28">

          {/* Left — brand statement */}
          <div className="wcu-left opacity-0 flex flex-col justify-center">
            <span className="eyebrow">Why PAS</span>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-[#F2F2F2] md:text-[2.5rem] lg:text-[3rem]">
              Where Expertise<br />Meets Integrity
            </h2>
            <p className="mt-6 max-w-[340px] font-body text-[13px] leading-[1.85] text-[#505050]">
              Twelve years of uncompromising standards have built a reputation
              that luxury automotive owners in the region trust — and return to.
            </p>

            {/* Decorative number block */}
            <div
              className="mt-14 pt-9 flex items-end gap-5"
              style={{ borderTop: "1px solid rgba(212,175,55,0.1)" }}
            >
              <div>
                <p
                  className="font-display font-semibold leading-none select-none"
                  style={{ fontSize: "clamp(4rem, 8vw, 6rem)", color: "rgba(212,175,55,0.1)" }}
                >
                  12
                </p>
                <p className="mt-2 font-body text-[10px] uppercase tracking-[0.28em] text-[#383838]">
                  Years of Excellence
                </p>
              </div>

              {/* Small brand mark */}
              <div className="mb-3 ml-auto flex flex-col items-end gap-1">
                <div className="h-px w-8" style={{ background: "rgba(212,175,55,0.3)" }} aria-hidden />
                <p className="font-body text-[9px] uppercase tracking-[0.3em] text-[#282828]">Est. 2012</p>
              </div>
            </div>
          </div>

          {/* Right — reasons grid */}
          <div className="wcu-grid grid grid-cols-1 gap-0 sm:grid-cols-2">
            {REASONS.map(({ icon: Icon, title, body }, idx) => (
              <div
                key={title}
                className="wcu-item group opacity-0 p-7 transition-colors duration-400"
                style={{
                  borderTop: "1px solid rgba(212,175,55,0.1)",
                  borderLeft: idx % 2 === 1 ? "1px solid rgba(212,175,55,0.08)" : undefined,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "rgba(212,175,55,0.025)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.background = "transparent";
                }}
              >
                {/* Icon box */}
                <div
                  className="mb-5 inline-flex h-9 w-9 items-center justify-center transition-transform duration-400 group-hover:scale-110"
                  style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.1)" }}
                >
                  <Icon className="h-4 w-4 text-[#D4AF37]" strokeWidth={1.25} aria-hidden />
                </div>

                <h3 className="font-display text-[10px] font-medium uppercase tracking-[0.2em] text-[#DEDEDE]">
                  {title}
                </h3>
                <p className="mt-3 font-body text-[12.5px] leading-[1.8] text-[#484848] transition-colors duration-300 group-hover:text-[#5C5C5C]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}