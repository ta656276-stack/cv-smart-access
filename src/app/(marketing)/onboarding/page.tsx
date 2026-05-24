import type { Metadata } from "next";
import WizardContainer from "@/components/onboarding/WizardContainer";

export const metadata: Metadata = {
  title: "Cuestionario",
  description:
    "Cuestionario de orientación laboral. Responde preguntas simples para que podamos ayudarte mejor.",
};

export default function OnboardingPage() {
  return (
    <div className="py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-5">
            Cuéntanos sobre ti
          </h1>
          <p className="text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Solo 3 pasos, muy simples. Puedes pausar y continuar cuando quieras.
          </p>
        </div>
        <WizardContainer />
      </div>
    </div>
  );
}
