"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FileText, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/welcome", label: "Bienvenida" },
  { href: "/upload", label: "Mi CV" },
  { href: "/onboarding", label: "Cuestionario" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="CV Smart Access - Inicio"
          >
            <div className="w-11 h-11 rounded-xl gradient-brand flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200">
              <FileText className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-foreground">
                CV Smart
              </span>
              <span className="text-xl font-bold text-primary"> Access</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-2"
            aria-label="Navegación principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-5 py-3 rounded-xl text-lg font-medium transition-all duration-200",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  pathname === link.href
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground"
                )}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              render={<Link href="/welcome" />}
              size="lg"
              className="text-lg font-semibold px-7 h-13 rounded-xl shadow-sm"
            >
              Comenzar gratis
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-3 rounded-xl hover:bg-accent transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <X className="w-7 h-7" aria-hidden="true" />
            ) : (
              <Menu className="w-7 h-7" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <motion.nav
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden py-4 border-t border-border"
            aria-label="Menú móvil"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-5 py-4 rounded-xl text-xl font-medium transition-all duration-200",
                    pathname === link.href
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-accent"
                  )}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <Button
                render={<Link href="/welcome" onClick={() => setIsOpen(false)} />}
                size="lg"
                className="mt-3 text-xl font-semibold h-15 rounded-xl"
              >
                Comenzar gratis
              </Button>
            </div>
          </motion.nav>
        )}
      </div>
    </header>
  );
}
