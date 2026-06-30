import HeroSection from "@/src/app/(public)/home/components/HeroSection";
import ServicesSection from "@/src/app/(public)/home/components/ServicesSection";
import ProductsSection from "@/src/app/(public)/home/components/ProductsSection"; // Imported new section
import WhyChooseUsSection from "@/src/app/(public)/home/components/WhyChooseUsSection";
import TestimonialsSection from "@/src/app/(public)/home/components/TestimonialsSection";
import CTASection from "@/src/app/(public)/home/components/CTASection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  );
}