"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { ServiceItem } from "@/src/types/service";

interface ServiceCardProps {
  service:    ServiceItem;
  className?: string;
}

export default function ServiceCard({ service, className = "" }: ServiceCardProps) {
  const Icon      = service.icon;
  const cardRef   = useRef<HTMLDivElement>(null);
  const glowRef   = useRef<HTMLDivElement>(null);
  const shineRef  = useRef<HTMLDivElement>(null);
  const iconRef   = useRef<HTMLDivElement>(null);
  const ruleRef   = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;
    const y = (e.clientY - top)  / height - 0.5;

    gsap.to(el, {
      rotateY: x * 8,
      rotateX: -y * 8,
      duration: 0.5,
      ease: "power1.out",
      transformPerspective: 900,
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: (e.clientX - left) - width / 2,
        y: (e.clientY - top)  - height / 2,
        opacity: 1,
        duration: 0.35,
        ease: "power1.out",
      });
    }

    // Shine follows mouse X
    if (shineRef.current) {
      const pct = ((e.clientX - left) / width) * 100;
      gsap.to(shineRef.current, {
        backgroundPosition: `${pct}% 0%`,
        opacity: 0.06,
        duration: 0.4,
        ease: "power1.out",
      });
    }
  };

  const handleMouseEnter = () => {
    if (iconRef.current) {
      gsap.to(iconRef.current, { y: -3, scale: 1.12, duration: 0.4, ease: "power2.out" });
    }
    if (ruleRef.current) {
      gsap.to(ruleRef.current, { width: "4rem", duration: 0.5, ease: "power3.out" });
    }
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "power2.out" });

    if (glowRef.current) gsap.to(glowRef.current, { opacity: 0, duration: 0.45 });
    if (shineRef.current) gsap.to(shineRef.current, { opacity: 0, duration: 0.4 });
    if (iconRef.current) gsap.to(iconRef.current, { y: 0, scale: 1, duration: 0.4, ease: "power2.out" });
    if (ruleRef.current) gsap.to(ruleRef.current, { width: "2rem", duration: 0.5, ease: "power3.out" });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        boxShadow: "0 1px 0 0 rgba(212,175,55,0.06), inset 0 1px 0 0 rgba(255,255,255,0.02)",
      }}
      className={`service-card group relative flex flex-col overflow-hidden border border-[rgba(212,175,55,0.1)] bg-[#0D0D0D] p-9 transition-all duration-500 hover:border-[rgba(212,175,55,0.32)] hover:bg-[#111111] ${className}`}
    >
      {/* Cursor-tracking glow */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.11) 0%, transparent 70%)" }}
      />

      {/* Shine sweep overlay */}
      <div
        ref={shineRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background: "linear-gradient(105deg, transparent 40%, rgba(212,175,55,0.15) 50%, transparent 60%)",
          backgroundSize: "200% 100%",
        }}
      />

      {/* Top gold accent rule — animates on hover */}
      <div
        ref={ruleRef}
        aria-hidden
        className="mb-9"
        style={{ height: "1px", width: "2rem", background: "linear-gradient(to right, #D4AF37, rgba(212,175,55,0.3))" }}
      />

      {/* Icon */}
      <div ref={iconRef} className="mb-7">
        <div
          className="inline-flex h-11 w-11 items-center justify-center"
          style={{
            background: "rgba(212,175,55,0.05)",
            border: "1px solid rgba(212,175,55,0.1)",
          }}
        >
          <Icon
            className="h-5 w-5 text-[#D4AF37]"
            strokeWidth={1.25}
            aria-hidden
          />
        </div>
      </div>

      {/* Title */}
      <h3 className="font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8E8E8]">
        {service.title}
      </h3>

      {/* Description */}
      <p className="mt-4 font-body text-[13px] leading-[1.8] text-[#5C5C5C] transition-colors duration-300 group-hover:text-[#787878]">
        {service.description}
      </p>

      {/* Discover link */}
      <Link
        href={service.href}
        className="mt-auto pt-9 flex items-center gap-2.5 font-body text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] opacity-50 transition-all duration-400 group-hover:opacity-100"
      >
        Discover
        <span className="transition-transform duration-350 group-hover:translate-x-1.5">→</span>
      </Link>

      {/* Bottom edge accent — reveals on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "linear-gradient(to right, transparent, rgba(212,175,55,0.28), transparent)" }}
      />

      {/* Left edge accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(212,175,55,0.2), transparent)" }}
      />
    </div>
  );
}