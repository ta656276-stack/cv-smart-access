import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, ArrowRight, FileText, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Mis resultados",
  description: "Tu perfil profesional analizado. Aquí encontrarás tus próximos pasos.",
};

export default function ResultsPage() {
  return (
    <div className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-6 px-5 py-2.5 rounded-full bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 text-lg font-semibold border border-green-200 dark:border-green-800">
            <CheckCircle className="w-5 h-5" aria-hidden="true" />
            ¡Cuestionario completado!
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-5">
            Tu perfil está listo
          </h1>
          <p className="text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Hemos procesado tu información. Aquí tienes un resumen de tu perfil
            profesional.
          </p>
        </div>

        {/* Results grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Card className="border-2 hover:border-primary/40 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/40 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold">Tu CV</h2>
              </div>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary" className="text-lg px-4 py-1.5 mb-4 font-semibold">
                ✓ Subido correctamente
              </Badge>
              <p className="text-xl text-muted-foreground">
                Tu currículum ha sido guardado de forma segura.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/40 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-950/40 flex items-center justify-center">
                  <Star className="w-6 h-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold">Análisis IA</h2>
              </div>
            </CardHeader>
            <CardContent>
              <Badge className="text-lg px-4 py-1.5 mb-4 font-semibold bg-amber-100 text-amber-700 border border-amber-200 hover:bg-amber-100">
                <Clock className="w-4 h-4 mr-2" aria-hidden="true" />
                Próximamente
              </Badge>
              <p className="text-xl text-muted-foreground">
                El análisis inteligente de tu perfil estará disponible en la
                próxima versión.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Coming soon card */}
        <Card className="border-2 border-dashed border-primary/30 bg-primary/3 mb-10">
          <CardContent className="py-10 text-center">
            <div className="w-20 h-20 rounded-full gradient-brand mx-auto flex items-center justify-center mb-6">
              <Star className="w-10 h-10 text-white" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Análisis personalizado — Próximamente
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
              En la siguiente fase, la plataforma analizará tu CV automáticamente
              y te ofrecerá recomendaciones personalizadas de empleo.
            </p>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button
            render={<Link href="/upload" />}
            size="lg"
            className="text-xl font-bold h-16 px-10 rounded-2xl shadow-lg w-full sm:w-auto"
            id="results-upload-btn"
          >
            <FileText className="mr-2 w-5 h-5" aria-hidden="true" />
            Gestionar mi CV
          </Button>
          <Button
            render={<Link href="/" />}
            variant="outline"
            size="lg"
            className="text-xl font-semibold h-16 px-10 rounded-2xl border-2 w-full sm:w-auto"
            id="results-home-btn"
          >
            Volver al inicio
            <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
