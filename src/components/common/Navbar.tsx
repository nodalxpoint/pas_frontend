"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/src/context/CartContext";

const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "About",    href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Shop",     href: "/shop" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount, openDrawer } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const containerRef  = useRef<HTMLDivElement>(null);
  const curtainRef    = useRef<HTMLDivElement>(null);
  const linksWrapRef  = useRef<HTMLDivElement>(null);
  const linkItemsRef  = useRef<(HTMLDivElement | null)[]>([]);
  const lineTopRef    = useRef<HTMLSpanElement>(null);
  const lineBotRef    = useRef<HTMLSpanElement>(null);
  const orbRef        = useRef<HTMLDivElement>(null);
  
  const timelineRef   = useRef<gsap.core.Timeline | null>(null);

  // High-performance scroll listener
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Structural body scroll isolation layout controller
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Master Orchestration: Cinematic Menu GSAP Timeline Setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      const top = lineTopRef.current;
      const bot = lineBotRef.current;
      const curtain = curtainRef.current;
      const linksWrap = linksWrapRef.current;
      const validItems = linkItemsRef.current.filter(Boolean) as HTMLDivElement[];
      const orb = orbRef.current;

      if (!top || !bot || !curtain || !linksWrap) return;

      // Master isolated animation timeline engine
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.inOut" },
      });

      // 1. Double Line Hamburger Configuration to Perfect 'X' Transformation
      tl.to(top, { y: 4, rotation: 45, width: "24px", duration: 0.45 }, 0)
        .to(bot, { y: -4, rotation: -45, width: "24px", duration: 0.45 }, 0)
        .to([top, bot], { boxShadow: "0 0 12px rgba(212,175,55,0.6)", duration: 0.4 }, 0);

      // 2. Full Screen Luxury Top Curtain Curtain Reveal Configuration
      tl.to(curtain, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 0.8,
      }, 0);

      // FIX: Force set rendering visibility right as the curtain descends
      tl.set(linksWrap, { visibility: "visible" }, 0.2)
        .to(linksWrap, { opacity: 1, duration: 0.4 }, 0.2)
        .to(orb, { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" }, 0.2);

      // 4. Staggered Mask Reveal of Core Text Links (Tweaked timing and positions)
      tl.fromTo(
        validItems,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        0.35
      );

      timelineRef.current = tl;
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Watch state variable shifts to control playback
  useEffect(() => {
    if (!timelineRef.current) return;
    if (isOpen) {
      timelineRef.current.play();
    } else {
      timelineRef.current.reverse();
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu  = () => setIsOpen(false);

  return (
    <div ref={containerRef}>
      {/* Fixed Layout Structural Top Header Viewport Layer */}
      <header
        className={`fixed inset-x-0 top-0 z-[95] transition-all duration-500 ${
          isScrolled && !isOpen
            ? "bg-[#0B0B0B]/85 border-b border-white/[0.06] backdrop-blur-md py-4"
            : "bg-transparent py-6"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          
          {/* LEFT SIDE: Double Line Hamburger Control Shell */}
          <div className="z-[100] flex flex-1 items-center justify-start">
            <button
              onClick={toggleMenu}
              aria-label={isOpen ? "Close configuration menu" : "Open system master navigation"}
              aria-expanded={isOpen}
              className="group flex h-10 w-10 flex-col items-start justify-center focus-visible:outline-none animate-none"
              style={{ cursor: "pointer" }}
            >
              <div className="flex flex-col gap-1.5 items-start justify-center h-full w-full">
                <span
                  ref={lineTopRef}
                  className="h-[1.5px] w-6 rounded-full bg-[#F8F6F2] transition-colors duration-300 will-change-transform group-hover:bg-[#D4AF37]"
                  style={{ transformOrigin: "center center" }}
                />
                <span
                  ref={lineBotRef}
                  className="h-[1.5px] w-4 rounded-full bg-[#F8F6F2] transition-all duration-300 will-change-transform group-hover:bg-[#D4AF37] group-hover:w-6"
                  style={{ transformOrigin: "center center" }}
                />
              </div>
            </button>
          </div>

          {/* ABSOLUTE CENTERED BRAND WORDMARK DESIGNATION */}
          <div className="absolute left-1/2 top-1/2 z-[100] -translate-x-1/2 -translate-y-1/2 text-center">
            <Link
              href="/"
              onClick={closeMenu}
              className="group flex flex-col items-center focus-visible:outline-none"
              aria-label="PAS Corporate Space Homepage"
            >
              <span className="font-display text-2xl font-bold tracking-[0.32em] text-[#D4AF37] transition-all duration-500 group-hover:tracking-[0.38em]">
                PAS
              </span>
              <span className="font-body text-[6.5px] uppercase tracking-[0.5em] text-[#F8F6F2]/30 transition-colors duration-300 group-hover:text-[#F8F6F2]/60">
                Premium Automotive
              </span>
            </Link>
          </div>

          {/* RIGHT SIDE: Cart Icon with live item-count badge */}
          <div className="z-[100] flex flex-1 items-center justify-end">
            <button
              onClick={openDrawer}
              aria-label="Open cart"
              className="group relative flex h-10 w-10 items-center justify-center focus-visible:outline-none"
            >
              <ShoppingBag className="h-5 w-5 text-[#F8F6F2] transition-colors duration-300 group-hover:text-[#D4AF37]" />
              {totalCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D4AF37] font-mono text-[9px] font-bold text-[#0B0B0B]">
                  {totalCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* FULL-SCREEN ULTRA-PREMIUM KINETIC CURTAIN PANEL */}
      <div
        ref={curtainRef}
        className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B0B0B] touch-none select-none"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
      >
        {/* Subtle Luxury Noise Surface Layering */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.02]" aria-hidden="true">
          <filter id="navNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#navNoise)" />
        </svg>

        {/* Ambient Gold Radial Core Background Layer */}
        <div
          ref={orbRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-0 scale-90"
          style={{
            background: "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, rgba(212,175,55,0.01) 50%, transparent 75%)",
            filter: "blur(65px)",
          }}
        />

        {/* FIX: Removed utility collision classes. Using direct flex and strict z-index stacking */}
        <div
          ref={linksWrapRef}
          className="relative z-[99] flex flex-col items-center justify-center text-center opacity-0"
          style={{ visibility: "hidden" }}
        >
          <nav className="flex flex-col gap-y-5 md:gap-y-7" role="list">
            {NAV_LINKS.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <div
                  key={link.href}
                  ref={(el) => { linkItemsRef.current[i] = el; }}
                  className="overflow-hidden py-1"
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`group relative block font-display text-2xl font-light uppercase tracking-[0.25em] md:text-4xl transition-colors duration-400 focus-visible:outline-none ${
                      isActive ? "text-[#D4AF37]" : "text-[#F8F6F2]/70 hover:text-[#F8F6F2]"
                    }`}
                  >
                    <span className="relative inline-block transform duration-500 will-change-transform group-hover:translate-x-1">
                      {link.label}
                    </span>

                    {/* Architectural Gold Micro Underline Interaction System */}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent transition-all duration-500 origin-center ${
                        isActive ? "w-full scale-x-100" : "w-full scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}