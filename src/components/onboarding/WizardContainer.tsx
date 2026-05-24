"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { QuestionnaireData, WizardStep, TargetAreaOption, AvailabilityOption } from "@/types";
import { ArrowRight, ArrowLeft, CheckCircle, User, Briefcase, Target } from "lucide-react";

const TOTAL_STEPS = 3;

const targetAreas: { value: TargetAreaOption; label: string; emoji: string }[] = [
  { value: "TECHNOLOGY", label: "Tecnología", emoji: "💻" },
  { value: "ADMINISTRATION", label: "Administración", emoji: "📋" },
  { value: "SALES", label: "Ventas", emoji: "🤝" },
  { value: "EDUCATION", label: "Educación", emoji: "📚" },
  { value: "HEALTH", label: "Salud", emoji: "🏥" },
  { value: "OTHER", label: "Otro sector", emoji: "🔍" },
];

const availabilityOptions: { value: AvailabilityOption; label: string; desc: string }[] = [
  { value: "IMMEDIATE", label: "De inmediato", desc: "Puedo empezar ya" },
  { value: "ONE_MONTH", label: "En 1 mes", desc: "Necesito un mes" },
  { value: "THREE_MONTHS", label: "En 3 meses", desc: "Necesito más tiempo" },
  { value: "EXPLORING", label: "Solo explorando", desc: "Aún no lo sé" },
];

const stepIcons = [User, Briefcase, Target];
const stepTitles = ["Datos personales", "Tu experiencia", "Lo que buscas"];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function WizardContainer() {
  const router = useRouter();
  const [step, setStep] = useState<WizardStep>(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState<QuestionnaireData>({
    fullName: "",
    age: undefined,
    location: "",
    yearsExp: undefined,
    lastRole: "",
    targetArea: undefined,
    availability: undefined,
  });

  const progress = ((step - 1) / TOTAL_STEPS) * 100;

  const update = (field: keyof QuestionnaireData, value: string | number | undefined) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const goNext = () => {
    if (step < TOTAL_STEPS) {
      setDirection(1);
      setStep((s) => (s + 1) as WizardStep);
    }
  };

  const goBack = () => {
    if (step > 1) {
      setDirection(-1);
      setStep((s) => (s - 1) as WizardStep);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // TODO: Call API route
    await new Promise((r) => setTimeout(r, 1500));
    router.push("/results");
  };

  const canContinueStep1 = !!(data.fullName?.trim() && data.age && data.location?.trim());
  const canContinueStep2 = !!(data.yearsExp !== undefined && data.lastRole?.trim());
  const canContinueStep3 = !!(data.targetArea && data.availability);

  const canContinue =
    step === 1 ? canContinueStep1 : step === 2 ? canContinueStep2 : canContinueStep3;

  return (
    <div className="space-y-8">
      {/* Progress section */}
      <div className="space-y-4">
        {/* Step indicators */}
        <div className="flex items-center justify-between gap-2">
          {Array.from({ length: TOTAL_STEPS }, (_, i) => {
            const StepIcon = stepIcons[i];
            const stepNum = (i + 1) as WizardStep;
            const isActive = step === stepNum;
            const isCompleted = step > stepNum;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300",
                    isCompleted
                      ? "gradient-brand"
                      : isActive
                      ? "bg-primary text-primary-foreground shadow-md scale-110"
                      : "bg-muted text-muted-foreground"
                  )}
                  aria-label={`Paso ${stepNum}: ${stepTitles[i]}`}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <CheckCircle className="w-7 h-7 text-white" aria-hidden="true" />
                  ) : (
                    <StepIcon
                      className={cn("w-7 h-7", isActive ? "text-primary-foreground" : "")}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <span
                  className={cn(
                    "text-base font-semibold text-center leading-tight",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {stepTitles[i]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div>
          <Progress
            value={progress}
            className="h-3 rounded-full"
            aria-label={`Progreso: paso ${step} de ${TOTAL_STEPS}`}
          />
          <p className="text-right text-lg text-muted-foreground mt-2 font-medium">
            Paso {step} de {TOTAL_STEPS}
          </p>
        </div>
      </div>

      {/* Step card */}
      <div className="overflow-hidden rounded-3xl border-2 border-border bg-card shadow-sm">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="p-8 md:p-12"
          >
            {step === 1 && <Step1 data={data} update={update} />}
            {step === 2 && <Step2 data={data} update={update} />}
            {step === 3 && <Step3 data={data} update={update} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-4">
        {step > 1 && (
          <Button
            onClick={goBack}
            variant="outline"
            size="lg"
            className="text-xl font-semibold h-16 px-8 rounded-2xl border-2 flex-1 sm:flex-none"
            id={`wizard-back-step-${step}`}
          >
            <ArrowLeft className="mr-2 w-5 h-5" aria-hidden="true" />
            Atrás
          </Button>
        )}

        {step < TOTAL_STEPS ? (
          <Button
            onClick={goNext}
            disabled={!canContinue}
            size="lg"
            className="text-xl font-bold h-16 px-10 rounded-2xl shadow-md flex-1"
            id={`wizard-next-step-${step}`}
          >
            Continuar
            <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!canContinue || isSubmitting}
            size="lg"
            className="text-xl font-bold h-16 px-10 rounded-2xl shadow-md flex-1"
            id="wizard-submit-btn"
          >
            {isSubmitting ? (
              <>Enviando...</>
            ) : (
              <>
                <CheckCircle className="mr-2 w-6 h-6" aria-hidden="true" />
                Finalizar
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}

// ─── Step 1: Datos personales ───────────────────────────
function Step1({
  data,
  update,
}: {
  data: QuestionnaireData;
  update: (f: keyof QuestionnaireData, v: string | number | undefined) => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          ¿Cómo te llamas?
        </h2>
        <p className="text-xl text-muted-foreground">
          Cuéntanos un poco sobre ti. Esta información es privada.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label htmlFor="fullName" className="text-xl font-semibold">
            Nombre completo <span className="text-destructive" aria-label="requerido">*</span>
          </Label>
          <Input
            id="fullName"
            value={data.fullName ?? ""}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Ej: María García López"
            className="text-xl h-16 rounded-xl px-5 border-2"
            autoComplete="name"
            required
            aria-required="true"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="age" className="text-xl font-semibold">
              Edad <span className="text-destructive" aria-label="requerido">*</span>
            </Label>
            <Input
              id="age"
              type="number"
              min={18}
              max={99}
              value={data.age ?? ""}
              onChange={(e) => update("age", e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Ej: 47"
              className="text-xl h-16 rounded-xl px-5 border-2"
              required
              aria-required="true"
            />
          </div>

          <div className="space-y-3">
            <Label htmlFor="location" className="text-xl font-semibold">
              Ciudad / País <span className="text-destructive" aria-label="requerido">*</span>
            </Label>
            <Input
              id="location"
              value={data.location ?? ""}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Ej: Madrid, España"
              className="text-xl h-16 rounded-xl px-5 border-2"
              autoComplete="address-level2"
              required
              aria-required="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Step 2: Experiencia laboral ────────────────────────
function Step2({
  data,
  update,
}: {
  data: QuestionnaireData;
  update: (f: keyof QuestionnaireData, v: string | number | undefined) => void;
}) {
  const expOptions = [
    { value: 0, label: "Primer empleo", desc: "Sin experiencia" },
    { value: 1, label: "1–3 años", desc: "Poca experiencia" },
    { value: 5, label: "4–10 años", desc: "Experiencia media" },
    { value: 15, label: "Más de 10 años", desc: "Senior" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Tu experiencia laboral
        </h2>
        <p className="text-xl text-muted-foreground">
          No importa cuánta o cuánta poca tengas. Todo tiene valor.
        </p>
      </div>

      <div className="space-y-6">
        {/* Years of experience — big tap targets */}
        <div className="space-y-3">
          <Label className="text-xl font-semibold">
            ¿Cuántos años de experiencia tienes?{" "}
            <span className="text-destructive" aria-label="requerido">*</span>
          </Label>
          <div className="grid grid-cols-2 gap-4" role="radiogroup" aria-label="Años de experiencia">
            {expOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={data.yearsExp === opt.value}
                onClick={() => update("yearsExp", opt.value)}
                id={`yearsExp-${opt.value}`}
                className={cn(
                  "p-5 rounded-2xl border-2 text-left transition-all duration-200",
                  "hover:border-primary/60 hover:bg-primary/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  data.yearsExp === opt.value
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border bg-card"
                )}
              >
                <p className="text-xl font-bold text-foreground">{opt.label}</p>
                <p className="text-lg text-muted-foreground">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Last role */}
        <div className="space-y-3">
          <Label htmlFor="lastRole" className="text-xl font-semibold">
            ¿Cuál fue tu último puesto de trabajo?{" "}
            <span className="text-destructive" aria-label="requerido">*</span>
          </Label>
          <Input
            id="lastRole"
            value={data.lastRole ?? ""}
            onChange={(e) => update("lastRole", e.target.value)}
            placeholder="Ej: Auxiliar administrativo, Dependiente, Enfermero..."
            className="text-xl h-16 rounded-xl px-5 border-2"
            required
            aria-required="true"
          />
        </div>
      </div>
    </div>
  );
}

// ─── Step 3: Objetivos ──────────────────────────────────
function Step3({
  data,
  update,
}: {
  data: QuestionnaireData;
  update: (f: keyof QuestionnaireData, v: string | number | undefined) => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          ¿Qué estás buscando?
        </h2>
        <p className="text-xl text-muted-foreground">
          Dinos en qué sector y cuándo puedes empezar.
        </p>
      </div>

      {/* Target area grid */}
      <div className="space-y-3">
        <Label className="text-xl font-semibold">
          Sector de interés{" "}
          <span className="text-destructive" aria-label="requerido">*</span>
        </Label>
        <div
          className="grid grid-cols-2 sm:grid-cols-3 gap-4"
          role="radiogroup"
          aria-label="Sector de interés"
        >
          {targetAreas.map((area) => (
            <button
              key={area.value}
              type="button"
              role="radio"
              aria-checked={data.targetArea === area.value}
              onClick={() => update("targetArea", area.value)}
              id={`targetArea-${area.value}`}
              className={cn(
                "p-5 rounded-2xl border-2 text-center transition-all duration-200",
                "hover:border-primary/60 hover:bg-primary/5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                data.targetArea === area.value
                  ? "border-primary bg-primary/10 shadow-sm"
                  : "border-border bg-card"
              )}
            >
              <span className="text-4xl mb-3 block" aria-hidden="true">
                {area.emoji}
              </span>
              <span className="text-lg font-bold text-foreground block">
                {area.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="space-y-3">
        <Label className="text-xl font-semibold">
          ¿Cuándo puedes empezar?{" "}
          <span className="text-destructive" aria-label="requerido">*</span>
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" role="radiogroup" aria-label="Disponibilidad">
          {availabilityOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={data.availability === opt.value}
              onClick={() => update("availability", opt.value)}
              id={`availability-${opt.value}`}
              className={cn(
                "p-5 rounded-2xl border-2 text-left transition-all duration-200",
                "hover:border-primary/60 hover:bg-primary/5",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                data.availability === opt.value
                  ? "border-primary bg-primary/10 shadow-sm"
                  : "border-border bg-card"
              )}
            >
              <p className="text-xl font-bold text-foreground">{opt.label}</p>
              <p className="text-lg text-muted-foreground">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
