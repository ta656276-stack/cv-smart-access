"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  FileText,
  MessageSquare,
  BarChart3,
  CheckCircle,
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    number: "1",
    title: "Sube tu CV",
    description: "Comparte tu currículum con nosotros. Solo tarda 1 minuto.",
    color: "bg-blue-100 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400",
  },
  {
    icon: MessageSquare,
    number: "2",
    title: "Responde el cuestionario",
    description:
      "Preguntas simples sobre tu experiencia y lo que buscas. Sin prisa.",
    color:
      "bg-purple-100 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400",
  },
  {
    icon: BarChart3,
    number: "3",
    title: "Recibe tu análisis",
    description: "Te mostramos un resumen claro de tu perfil y próximos pasos.",
    color:
      "bg-green-100 dark:bg-green-950/40 text-green-600 dark:text-green-400",
  },
];

export default function WelcomeScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-4">
      <div className="w-full max-w-4xl mx-auto text-center">
        {/* Welcome badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full bg-primary/10 text-primary text-lg font-semibold border border-primary/20"
        >
          <CheckCircle className="w-5 h-5" aria-hidden="true" />
          ¡Estás en el lugar correcto!
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.65 }}
          className="text-5xl md:text-6xl font-extrabold text-foreground leading-tight mb-6"
        >
          Bienvenido a{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, oklch(0.44 0.19 240), oklch(0.52 0.19 280))",
            }}
          >
            CV Smart Access
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-2xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-16"
        >
          Te vamos a acompañar paso a paso. Todo muy simple, muy claro y{" "}
          <strong className="text-foreground">sin prisa</strong>.
        </motion.p>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.55 }}
              className="relative bg-card rounded-3xl border-2 border-border p-8 text-left hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full gradient-brand flex items-center justify-center shadow-md">
                <span className="text-white font-extrabold text-lg">
                  {step.number}
                </span>
              </div>

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl ${step.color} flex items-center justify-center mb-5`}
              >
                <step.icon className="w-8 h-8" aria-hidden="true" />
              </div>

              <h2 className="text-2xl font-bold text-foreground mb-3">
                {step.title}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          <Button
            render={<Link href="/upload" />}
            size="lg"
            className="text-2xl font-bold px-14 h-18 rounded-2xl shadow-lg w-full sm:w-auto"
            id="welcome-start-btn"
          >
            Comenzar ahora
            <ArrowRight className="ml-3 w-7 h-7" aria-hidden="true" />
          </Button>
          <Button
            render={<Link href="/onboarding" />}
            variant="outline"
            size="lg"
            className="text-xl font-semibold px-10 h-16 rounded-2xl w-full sm:w-auto border-2"
            id="welcome-questionnaire-btn"
          >
            Solo el cuestionario
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.5 }}
          className="mt-8 text-lg text-muted-foreground"
        >
          El proceso completo tarda menos de{" "}
          <strong className="text-foreground">10 minutos</strong>
        </motion.p>
      </div>
    </div>
  );
}
