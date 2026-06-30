"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsap } from "@/src/hooks/useGsap";
import ServiceCard from "./ServiceCard";
import { productService } from "@/src/services/product.service";
import { Product } from "@/src/types/product";
import { Wrench, Gauge, Disc3, CircleDot, LucideIcon } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Categories to Icon Mapper for Luxury aesthetics
const getServiceIcon = (categoryName: string): LucideIcon => {
  const name = categoryName.toLowerCase();
  if (name.includes("maintenance") || name.includes("service")) return Wrench;
  if (name.includes("performance") || name.includes("tuning")) return Gauge;
  if (name.includes("brake") || name.includes("suspension")) return Disc3;
  return CircleDot;
};

export default function ServicesSection() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Recent product allocations parameters ko as services catalog use kar rahe hain
    productService.getRecentProducts()
      .then((data) => {
        const transformedServices = data.slice(0, 4).map((item: Product) => ({
          id: String(item.id),
          title: item.name,
          description: item.description,
          icon: getServiceIcon(item.category?.name || ""),
          href: `/shop/${item.id}`
        }));
        setServices(transformedServices);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error setting dynamic service tracking:", err);
        setLoading(false);
      });
  }, []);

  const scopeRef = useGsap<HTMLElement>(() => {
    if (loading || services.length === 0) return;

    /* Header reveal */
    gsap.fromTo(
      ".services-eyebrow",
      { opacity: 0, y: 14 },
      {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".services-heading", start: "top 86%" },
      }
    );

    gsap.fromTo(
      ".services-title",
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0, duration: 0.8, ease: "expo.out",
        scrollTrigger: { trigger: ".services-heading", start: "top 85%" },
        delay: 0.1,
      }
    );

    gsap.fromTo(
      ".services-body",
      { opacity: 0, y: 18 },
      {
        opacity: 1, y: 0, duration: 0.7, ease: "power2.out",
        scrollTrigger: { trigger: ".services-heading", start: "top 84%" },
        delay: 0.2,
      }
    );

    /* Cards stagger */
    gsap.fromTo(
      ".service-card",
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.75, ease: "expo.out", stagger: 0.11,
        scrollTrigger: { trigger: ".services-grid", start: "top 82%" },
      }
    );
  }, [loading, services]);

  if (loading) return null; // Smooth transitions handling

  return (
    <section ref={scopeRef} className="bg-[#060606] py-28 md:py-40" id="services">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="services-heading mb-20">
          <span className="services-eyebrow eyebrow" style={{ opacity: 0 }}>Our Services</span>
          <div className="mt-5 flex items-end gap-8">
            <h2 className="services-title max-w-md font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[#F2F2F2] md:text-[2.6rem]" style={{ opacity: 0 }}>
              Precision Care &<br />Elite Components
            </h2>
            <div aria-hidden className="services-rule mb-2 hidden h-px flex-1 md:block" style={{ background: "linear-gradient(to right, rgba(212,175,55,0.25), transparent)", opacity: 0.8 }} />
          </div>
          <p className="services-body mt-5 max-w-sm font-body text-[13px] leading-[1.85] text-[#505050]" style={{ opacity: 0 }}>
            Every service delivered with the exacting standards your luxury vehicle deserves.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ background: "rgba(212,175,55,0.08)", boxShadow: "0 0 0 1px rgba(212,175,55,0.08)" }}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <p className="mt-10 text-center font-body text-[10px] uppercase tracking-[0.3em] text-[#2A2A2A]">
          Certified · Precision · Integrity
        </p>
      </div>
    </section>
  );
}