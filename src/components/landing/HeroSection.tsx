"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Clock, Award } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-32"
      aria-labelledby="hero-heading"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.52 0.19 240 / 12%), transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 max-w-6xl text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border border-primary/30 bg-primary/8 text-primary text-lg font-medium"
        >
          <Shield className="w-5 h-5" aria-hidden="true" />
          Plataforma 100% accesible y sin barreras
        </motion.div>

        {/* Heading */}
        <motion.h1
          id="hero-heading"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] tracking-tight mb-8"
        >
          Tu carrera profesional,{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, oklch(0.44 0.19 240), oklch(0.52 0.19 280))",
            }}
          >
            sin barreras
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-12"
        >
          Una plataforma diseñada especialmente para personas{" "}
          <strong className="text-foreground">mayores de 40 años</strong> y
          personas con discapacidad. Simple, clara y efectiva.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Button
            render={<Link href="/welcome" id="hero-cta-primary" />}
            size="lg"
            className="text-xl font-bold px-10 h-16 rounded-2xl shadow-lg w-full sm:w-auto"
          >
            Comenzar ahora
            <ArrowRight className="ml-3 w-6 h-6" aria-hidden="true" />
          </Button>
          <Button
            render={<Link href="/upload" id="hero-cta-secondary" />}
            variant="outline"
            size="lg"
            className="text-xl font-semibold px-10 h-16 rounded-2xl w-full sm:w-auto border-2"
          >
            Subir mi CV
          </Button>
        </motion.div>

        {/* Trust signals */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center mt-16 text-lg text-muted-foreground"
        >
          {[
            { icon: Shield, text: "Datos seguros y privados" },
            { icon: Clock, text: "Proceso en menos de 10 minutos" },
            { icon: Award, text: "Sin experiencia técnica requerida" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
