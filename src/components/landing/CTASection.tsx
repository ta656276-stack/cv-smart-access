"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

const steps = [
  { step: "1", label: "Sube tu CV", desc: "PDF o Word, sin complicaciones" },
  { step: "2", label: "Responde el cuestionario", desc: "Preguntas simples y claras" },
  { step: "3", label: "Recibe tu análisis", desc: "Resultados fáciles de entender" },
];

export default function CTASection() {
  return (
    <section
      className="py-24"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl gradient-brand p-12 md:p-16 text-white text-center shadow-2xl"
        >
          <h2
            id="cta-heading"
            className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
          >
            ¿Listo para dar el primer paso?
          </h2>
          <p className="text-2xl md:text-3xl opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed">
            Únete a miles de personas que ya encontraron su camino profesional
            con nuestra ayuda.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="bg-white/15 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="w-14 h-14 bg-white/25 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-extrabold">{item.step}</span>
                </div>
                <p className="text-xl font-bold mb-2">{item.label}</p>
                <p className="text-lg opacity-80">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Button
              render={<Link href="/welcome" />}
              size="lg"
              variant="secondary"
              className="text-xl font-bold px-12 h-16 rounded-2xl w-full sm:w-auto text-primary shadow-lg"
              id="cta-primary-btn"
            >
              Empezar gratis ahora
              <ArrowRight className="ml-3 w-6 h-6" aria-hidden="true" />
            </Button>
            <Button
              render={<Link href="/upload" />}
              size="lg"
              variant="outline"
              className="text-xl font-semibold px-10 h-16 rounded-2xl w-full sm:w-auto border-2 border-white text-white hover:bg-white/10"
              id="cta-secondary-btn"
            >
              Solo subir mi CV
            </Button>
          </div>

          {/* Trust */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-10 opacity-85 text-lg">
            {[
              "Sin tarjeta de crédito",
              "Completamente gratis",
              "Datos 100% seguros",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
