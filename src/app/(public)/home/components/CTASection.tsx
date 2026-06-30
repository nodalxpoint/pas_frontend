"use client";

import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@/src/hooks/useGsap";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const scopeRef = useGsap<HTMLElement>(() => {
    // Container fade-up
    gsap.fromTo(
      ".cta-inner",
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: "expo.out",
        scrollTrigger: { trigger: ".cta-inner", start: "top 84%" },
      }
    );

    // Inner elements stagger
    gsap.fromTo(
      ".cta-content > *",
      { y: 20, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: ".cta-inner", start: "top 80%" },
        delay: 0.2,
      }
    );

    // Ambient orb breathe
    const orb = document.querySelector(".cta-orb");
    if (orb) {
      gsap.to(orb, {
        scale: 1.2, opacity: 0.5, duration: 3.5,
        ease: "sine.inOut", repeat: -1, yoyo: true,
      });
    }
  }, []);

  return (
    <section ref={scopeRef} className="bg-[#0A0A0A] py-28 md:py-36" id="cta">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div
          className="cta-inner opacity-0 relative overflow-hidden px-8 py-20 text-center md:px-20 md:py-28"
          style={{
            background: "#0D0D0D",
            border: "1px solid rgba(212,175,55,0.12)",
            boxShadow: "0 0 0 1px rgba(212,175,55,0.04), 0 40px 120px rgba(0,0,0,0.5), inset 0 1px 0 0 rgba(255,255,255,0.02)",
          }}
        >
          {/* Ambient gold orb — center background */}
          <div
            aria-hidden
            className="cta-orb pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: "500px", height: "300px",
              borderRadius: "50%",
              background: "radial-gradient(ellipse, rgba(212,175,55,0.06) 0%, transparent 70%)",
              filter: "blur(50px)",
              opacity: 0.4,
            }}
          />

          {/* Decorative corner marks */}
          {(["tl", "tr", "bl", "br"] as const).map((pos) => (
            <span
              key={pos}
              aria-hidden
              className={`absolute ${
                pos === "tl" ? "top-5 left-5 border-t border-l" :
                pos === "tr" ? "top-5 right-5 border-t border-r" :
                pos === "bl" ? "bottom-5 left-5 border-b border-l" :
                                "bottom-5 right-5 border-b border-r"
              }`}
              style={{
                width: "20px", height: "20px",
                borderColor: "rgba(212,175,55,0.3)",
              }}
            />
          ))}

          {/* Decorative top rule */}
          <div
            aria-hidden
            className="mx-auto mb-10 h-px w-16"
            style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }}
          />

          <div className="cta-content relative z-10 flex flex-col items-center">
            <span className="eyebrow justify-center">Schedule a Visit</span>

            <h2 className="mx-auto mt-6 max-w-xl font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[#F2F2F2] md:text-5xl">
              Your Vehicle Deserves<br />Nothing Less Than Perfect
            </h2>

            <p className="mx-auto mt-7 max-w-sm font-body text-[13px] leading-[1.85] text-[#484848]">
              Book an appointment today and experience a level of automotive care
              that matches the vehicle you drive.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-gold">
                <span>Book Appointment</span>
              </Link>
              <Link href="/services" className="btn-ghost">
                Explore Services
              </Link>
            </div>

            {/* Bottom micro-label */}
            <p className="mt-10 font-body text-[9px] uppercase tracking-[0.35em] text-[#282828]">
              Complimentary Consultation · No Obligation
            </p>
          </div>

          {/* Decorative bottom rule */}
          <div
            aria-hidden
            className="mx-auto mt-10 h-px w-16"
            style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.4), transparent)" }}
          />
        </div>
      </div>
    </section>
  );
}