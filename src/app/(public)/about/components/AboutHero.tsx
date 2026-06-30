"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useGsap } from "@/src/hooks/useGsap";

export default function AboutHero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const breadcrumbRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const glowRef2 = useRef<HTMLDivElement>(null);
  const verticalLineRef = useRef<HTMLDivElement>(null);

  const containerRef = useGsap<HTMLDivElement>((ctx) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(
        [breadcrumbRef.current, subRef.current, scrollIndicatorRef.current, verticalLineRef.current],
        { opacity: 1, y: 0 }
      );
      const words = headingRef.current?.querySelectorAll(".word-reveal");
      if (words) gsap.set(words, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // 1. Lowered entrance sequence for structural assets to bypass Navbar elements
    tl.fromTo(verticalLineRef.current,
      { scaleY: 0, transformOrigin: "top center" },
      { scaleY: 1, duration: 1.4, ease: "power3.inOut" }
    );

    // 2. High-Fidelity Soft Ambient Flow Layers
    tl.fromTo(glowRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.8 }, 0.2)
      .fromTo(glowRef2.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 2.2 }, 0.4);

    // 3. Metadata Sequence Tracking
    tl.fromTo(breadcrumbRef.current, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.8 }, 0.5)
      .fromTo(".about-eyebrow", { opacity: 0, y: 10, letterSpacing: "0.3em" }, { opacity: 1, y: 0, letterSpacing: "0.45em", duration: 0.8 }, 0.6);

    // 4. Elite Word-Reveal Motion Pass
    const words = headingRef.current?.querySelectorAll(".word-reveal");
    if (words?.length) {
      tl.fromTo(Array.from(words),
        { yPercent: 100, opacity: 0, rotateX: -20 },
        { yPercent: 0, opacity: 1, rotateX: 0, duration: 1.3, stagger: 0.12, ease: "power4.out" },
        0.6
      );
    }

    // 5. Narrative Paragraph Cascade
    tl.fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9 }, 0.9)
      .fromTo(scrollIndicatorRef.current, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.8 }, 1.2);

    // Continuous deep-breathe organic loop animation
    gsap.to(glowRef.current, {
      x: 30,
      y: -20,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const scrollTick = scrollIndicatorRef.current?.querySelector(".scroll-tick");
    if (scrollTick) {
      gsap.to(scrollTick, {
        y: 20,
        opacity: 0,
        duration: 1.8,
        repeat: -1,
        ease: "power2.inOut"
      });
    }
  }, []);

  const headingWords = ["Precision.", "Passion.", "Premium."];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0B0B0B]"
    >
      {/* Structural Ambient Atmospheric Lighting Matrix */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.06) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div
        ref={glowRef2}
        className="absolute inset-0 pointer-events-none opacity-0"
        style={{
          background: "radial-gradient(ellipse 45% 40% at 50% 60%, rgba(212,175,55,0.03) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* FIX 1: Shifted Drop Line slightly lower (mt-24) to avoid absolute header overlaps completely */}
      <div
        ref={verticalLineRef}
        className="absolute top-24 left-1/2 -translate-x-1/2 w-[1px] h-20 opacity-20 origin-top scale-y-0 z-0"
        style={{
          background: "linear-gradient(to bottom, transparent, #D4AF37)",
        }}
        aria-hidden="true"
      />

      {/* Meta Navigation Structural Block */}
      <div
        ref={breadcrumbRef}
        className="absolute top-44 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.4em] text-[#666666] opacity-0 z-10"
      >
        <Link
          href="/"
          className="transition-colors duration-300 hover:text-[#D4AF37]"
        >
          Home
        </Link>
        <ChevronRight size={9} className="text-[#D4AF37]/60" />
        <span className="text-[#D4AF37]">Corporate Profile</span>
      </div>

      {/* Core Layout Presentation Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto mt-28">
        
        {/* Subtle Luxury Category Eyebrow */}
        <div className="about-eyebrow eyebrow justify-center mb-10 opacity-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#D4AF37]/80">PAS Identity Module</span>
        </div>

        {/* FIX 2: Replaced font-bold with font-light & increased line height for high-end editorial clarity */}
        <h1
          ref={headingRef}
          className="font-display font-light leading-[1.2] tracking-[0.02em] mb-12 text-[#F8F6F2]"
          style={{
            fontSize: "clamp(2.5rem, 6.5vw, 5.2rem)",
            perspective: "1200px",
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-[0.4em] gap-y-3">
            {headingWords.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden py-1">
                <span
                  className="word-reveal inline-block opacity-0 will-change-transform"
                  style={{
                    color: i === 1 ? "#D4AF37" : "#F8F6F2",
                    fontWeight: i === 1 ? 400 : 300,
                    textShadow: i === 1 ? "0 0 50px rgba(212,175,55,0.15)" : "none",
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </div>
        </h1>

        {/* Fine Body Narrative Description */}
        <p
          ref={subRef}
          className="mx-auto max-w-2xl font-body font-light leading-[1.9] text-[#B0B0B0] opacity-0"
          style={{
            fontSize: "clamp(0.85rem, 1.6vw, 0.95rem)",
            letterSpacing: "0.02em",
          }}
        >
          Executing an elite technical matrix of independent luxury automotive tailoring &mdash; formulated upon advanced computational mechanics, track diagnostics, and custom components handling.
        </p>
      </div>

      {/* Kinetic Progress Loop Selector */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-12 flex flex-col items-center gap-3 opacity-0"
        aria-hidden="true"
      >
        <span className="font-body text-[8px] font-semibold tracking-[0.5em] text-[#666666] uppercase">Scroll</span>
        <div className="relative h-10 w-[1px] bg-white/[0.08]">
          <div className="scroll-tick absolute top-13 left-0 h-3 w-[1px] bg-[#D4AF37]" />
        </div>
      </div>

      {/* Section Bottom Layout Edge Bleed */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #0B0B0B, transparent)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}