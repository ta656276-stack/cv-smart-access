import type { Metadata } from "next";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import CTASection from "@/components/landing/CTASection";

export const metadata: Metadata = {
  title: "CV Smart Access — Tu carrera, sin barreras",
  description:
    "Plataforma accesible para gestionar tu CV y encontrar empleo. Diseñada para personas mayores de 40 años y personas con discapacidad.",
};

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <CTASection />
    </>
  );
}
