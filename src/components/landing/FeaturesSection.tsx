"use client";

import { motion, Variants } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FileText, MessageSquare, BarChart3, Upload, Zap, Heart } from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Sube tu CV fácilmente",
    description:
      "Arrastra o selecciona tu currículum en PDF o Word. No se necesita conocimiento técnico.",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    icon: MessageSquare,
    title: "Cuestionario guiado",
    description:
      "Respondemos preguntas simples juntos, una a la vez. Sin prisas, sin complicaciones.",
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-950/30",
  },
  {
    icon: BarChart3,
    title: "Resultados claros",
    description:
      "Recibe un análisis de tu perfil profesional con recomendaciones fáciles de entender.",
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-950/30",
  },
  {
    icon: Heart,
    title: "Diseñado para ti",
    description:
      "Letras grandes, botones amplios, colores de alto contraste. Pensado desde el primer día.",
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-950/30",
  },
  {
    icon: FileText,
    title: "Tu CV siempre disponible",
    description:
      "Guarda y accede a tu currículum desde cualquier dispositivo, en cualquier momento.",
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
  {
    icon: Zap,
    title: "Proceso en minutos",
    description:
      "Todo el proceso completo toma menos de 10 minutos. Rápido, sin complicaciones.",
    color: "text-yellow-500",
    bg: "bg-yellow-50 dark:bg-yellow-950/30",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function FeaturesSection() {
  return (
    <section
      className="py-24 bg-muted/30"
      aria-labelledby="features-heading"
    >
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            id="features-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Todo lo que necesitas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-2xl text-muted-foreground max-w-2xl mx-auto"
          >
            Una sola plataforma diseñada para que cualquier persona pueda
            gestionar su búsqueda de empleo con confianza.
          </motion.p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Card className="h-full border-2 hover:border-primary/40 hover:shadow-lg transition-all duration-300 group cursor-default">
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon
                      className={`w-8 h-8 ${feature.color}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {feature.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
