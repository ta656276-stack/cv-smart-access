import Link from "next/link";
import { FileText, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer
      className="border-t border-border bg-muted/40"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold">
                CV Smart <span className="text-primary">Access</span>
              </span>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tu carrera profesional, sin barreras. Diseñado para personas
              mayores de 40 años y personas con discapacidad.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Plataforma</h3>
            <nav aria-label="Navegación pie de página">
              <ul className="space-y-3">
                {[
                  { href: "/", label: "Inicio" },
                  { href: "/welcome", label: "Bienvenida" },
                  { href: "/upload", label: "Subir mi CV" },
                  { href: "/onboarding", label: "Cuestionario" },
                  { href: "/results", label: "Mis resultados" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-lg text-muted-foreground hover:text-primary transition-colors duration-200 underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Accesibilidad */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Accesibilidad</h3>
            <ul className="space-y-3">
              {[
                "✓ Interfaz de alto contraste",
                "✓ Tipografía grande y clara",
                "✓ Compatible con lectores de pantalla",
                "✓ Navegación por teclado",
                "✓ Sin límite de tiempo",
              ].map((feature) => (
                <li
                  key={feature}
                  className="text-lg text-muted-foreground"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-lg text-muted-foreground">
          <p>
            © {new Date().getFullYear()} CV Smart Access. Todos los derechos
            reservados.
          </p>
          <p className="flex items-center gap-2">
            Hecho con{" "}
            <Heart
              className="w-5 h-5 text-red-500 fill-red-500"
              aria-label="amor"
            />{" "}
            para quienes más lo necesitan
          </p>
        </div>
      </div>
    </footer>
  );
}
