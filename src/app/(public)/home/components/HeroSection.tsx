"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

interface HeroSectionProps {
  videoSrc?:    string;
  posterSrc?:   string;
  heading?:     string;
  subheading?:  string;
  ctaLabel?:    string;
  ctaHref?:     string;
  ctaSecLabel?: string;
  ctaSecHref?:  string;
}

export default function HeroSection({
  videoSrc    = "/videos/hero.mp4",
  posterSrc   = "/hero-poster.jpg",
  heading     = "Experience Premium Car Care & Genuine Parts",
  subheading  = "Expert maintenance, diagnostics, and a curation of elite automotive components for discerning drivers.",
  ctaLabel    = "Explore Services",
  ctaHref     = "/services",
  ctaSecLabel = "View Collection",
  ctaSecHref  = "/shop",
}: HeroSectionProps) {
  const videoRef      = useRef<HTMLVideoElement>(null);
  const eyebrowRef    = useRef<HTMLDivElement>(null);
  const headingRef    = useRef<HTMLHeadingElement>(null);
  const subRef        = useRef<HTMLParagraphElement>(null);
  const ctaWrapRef    = useRef<HTMLDivElement>(null);
  const statsRef      = useRef<HTMLDivElement>(null);
  const scrollRef     = useRef<HTMLDivElement>(null);
  const ruleLeftRef   = useRef<HTMLDivElement>(null);
  const ruleRightRef  = useRef<HTMLDivElement>(null);
  const overlayRef    = useRef<HTMLDivElement>(null);
  const ambientRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (videoRef.current) {
      gsap.fromTo(videoRef.current, { opacity: 0 }, { opacity: 1, duration: 2.8, ease: "power2.out", delay: 0.1 });
    }

    if (prefersReduced) {
      gsap.set(
        [eyebrowRef.current, headingRef.current, subRef.current,
         ctaWrapRef.current, statsRef.current, scrollRef.current,
         ruleLeftRef.current, ruleRightRef.current],
        { opacity: 1, y: 0, scaleX: 1 }
      );
      return;
    }

    // Ambient orb subtle breathe
    if (ambientRef.current) {
      gsap.to(ambientRef.current, {
        scale: 1.15,
        opacity: 0.7,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    }

    const tl = gsap.timeline({ delay: 0.6 });

    // Rules expand
    tl.fromTo(ruleLeftRef.current, { scaleX: 0, transformOrigin: "right center" }, { scaleX: 1, duration: 1, ease: "expo.out" })
      .fromTo(ruleRightRef.current, { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 1, ease: "expo.out" }, "<");

    // Eyebrow
    tl.fromTo(eyebrowRef.current, { opacity: 0, y: 10, letterSpacing: "0.1em" }, { opacity: 1, y: 0, letterSpacing: "0.38em", duration: 0.7, ease: "power3.out" }, "-=0.6");

    // Heading lines
    const lines = headingRef.current?.querySelectorAll(".hero-line");
    if (lines?.length) {
      tl.fromTo(Array.from(lines), { y: 60, opacity: 0, skewY: 1.5 }, { y: 0, opacity: 1, skewY: 0, duration: 0.9, ease: "expo.out", stagger: 0.14 }, "-=0.3");
    }

    // Sub
    tl.fromTo(subRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" }, "-=0.4");

    // CTAs
    tl.fromTo(ctaWrapRef.current, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" }, "-=0.35");

    // Stats
    if (statsRef.current) {
      tl.fromTo(Array.from(statsRef.current.children), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.12 }, "-=0.3");
    }

    // Scroll indicator
    tl.fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.15");

    // Looping scroll dot
    const dot = scrollRef.current?.querySelector(".scroll-dot");
    if (dot) {
      gsap.to(dot, { y: 14, duration: 1.4, ease: "power1.inOut", repeat: -1, yoyo: true, delay: 2.2 });
    }
  }, []);

  const STATS = [
    { value: "12+",    label: "Years of Excellence" },
    { value: "4,800+", label: "Vehicles Serviced" },
    { value: "98%",    label: "Client Satisfaction" },
  ];

  const [headPart1, headPart2] = heading.includes("&")
    ? heading.split("&").map((s) => s.trim())
    : [heading, ""];

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden" aria-label="Hero">

      {/* Video layer */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          style={{ opacity: 0, filter: "brightness(0.88) saturate(1.05)" }}
          src={videoSrc}
          poster={posterSrc}
          autoPlay muted loop playsInline preload="metadata" aria-hidden
        />
      </div>

      {/* Cinematic overlay stack */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden>
        {/* Primary dark base */}
        <div className="absolute inset-0 bg-[#060606]/65" />
        {/* Top gradient — text readability */}
        <div className="absolute inset-x-0 top-0 h-[70%] bg-gradient-to-b from-[#060606]/55 to-transparent" />
        {/* Bottom pull */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#060606] to-transparent" />
        {/* Cinematic letterbox vignette */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(4,4,4,0.65) 100%)" }} />
        {/* Very faint warm gold cast — top left */}
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(212,175,55,0.05)] via-transparent to-transparent" />
      </div>

      {/* Ambient orb — deep atmospheric light */}
      <div
        ref={ambientRef}
        aria-hidden
        className="pointer-events-none absolute z-[2]"
        style={{
          top: "30%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px", height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(212,175,55,0.055) 0%, transparent 70%)",
          filter: "blur(60px)",
          opacity: 0.5,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-40 pt-32 text-center md:px-12">

        {/* Eyebrow row */}
        <div className="mb-8 flex items-center gap-6">
          <div
            ref={ruleLeftRef}
            aria-hidden
            className="h-px w-16 md:w-20"
            style={{ background: "linear-gradient(to left, #D4AF37, transparent)", opacity: 0 }}
          />
          <div
            ref={eyebrowRef}
            className="font-body text-[9px] uppercase tracking-[0.38em] text-[#D4AF37]"
            style={{ opacity: 0 }}
          >
            Premium Automotive
          </div>
          <div
            ref={ruleRightRef}
            aria-hidden
            className="h-px w-16 md:w-20"
            style={{ background: "linear-gradient(to right, #D4AF37, transparent)", opacity: 0 }}
          />
        </div>

        {/* Heading */}
        <h1
          ref={headingRef}
          className="mx-auto max-w-[900px] font-display font-semibold leading-[1.05] tracking-[-0.02em] text-[#F5F5F5]"
          style={{
            fontSize: "clamp(2.4rem, 5.8vw, 4.75rem)",
            textShadow: "0 4px 60px rgba(0,0,0,0.85), 0 1px 0 rgba(0,0,0,0.5)",
          }}
        >
          <span className="hero-line block" style={{ opacity: 0 }}>
            {headPart1}
          </span>
          {headPart2 && (
            <span
              className="hero-line block mt-2"
              style={{ opacity: 0, color: "#D4AF37", textShadow: "0 0 80px rgba(212,175,55,0.25), 0 4px 60px rgba(0,0,0,0.8)" }}
            >
              &amp; {headPart2}
            </span>
          )}
        </h1>

        {/* Thin gold rule under heading */}
        <div
          aria-hidden
          className="mx-auto mt-8 h-px w-12"
          style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.5), transparent)" }}
        />

        {/* Subheading */}
        <p
          ref={subRef}
          className="mx-auto mt-7 max-w-[480px] font-body leading-[1.9] text-[#C0C0C0]"
          style={{
            opacity: 0,
            fontSize: "clamp(0.8rem, 1.5vw, 0.9375rem)",
            letterSpacing: "0.015em",
            textShadow: "0 2px 24px rgba(0,0,0,0.9)",
          }}
        >
          {subheading}
        </p>

        {/* CTAs */}
        <div
          ref={ctaWrapRef}
          className="mt-11 flex flex-wrap items-center justify-center gap-4"
          style={{ opacity: 0 }}
        >
          <Link href={ctaHref} className="btn-gold">
            <span>{ctaLabel}</span>
          </Link>
          <Link href={ctaSecHref} className="btn-ghost">
            {ctaSecLabel}
          </Link>
        </div>

        {/* Stats */}
        <div
          ref={statsRef}
          className="mt-20 flex flex-wrap items-center justify-center gap-12 md:gap-24"
          aria-label="Key statistics"
        >
          {STATS.map((s, i) => (
            <div key={s.label} className="relative flex flex-col items-center gap-2">
              {/* Vertical divider */}
              {i > 0 && (
                <div
                  aria-hidden
                  className="absolute -left-6 top-1/2 hidden h-10 w-px -translate-y-1/2 md:block"
                  style={{ background: "rgba(212,175,55,0.18)" }}
                />
              )}
              <span
                className="font-display font-semibold leading-none"
                style={{
                  fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                  color: "#D4AF37",
                  textShadow: "0 0 40px rgba(212,175,55,0.28)",
                }}
              >
                {s.value}
              </span>
              <span className="font-body text-[9px] uppercase tracking-[0.26em] text-[#5C5C5C]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        style={{ opacity: 0 }}
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-[8px] uppercase tracking-[0.4em] text-[#4A4A4A]">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden" style={{ background: "rgba(212,175,55,0.1)" }}>
            <div
              className="scroll-dot absolute top-0 h-5 w-px"
              style={{ background: "linear-gradient(to bottom, transparent, #D4AF37, transparent)" }}
            />
          </div>
        </div>
      </div>

      {/* Bottom section bleed */}
      <div
        className="absolute inset-x-0 bottom-0 z-[6] h-32 pointer-events-none"
        style={{ background: "linear-gradient(to top, #060606, transparent)" }}
        aria-hidden
      />
    </section>
  );
}