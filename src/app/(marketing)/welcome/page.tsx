import type { Metadata } from "next";
import WelcomeScreen from "@/components/welcome/WelcomeScreen";

export const metadata: Metadata = {
  title: "Bienvenida",
  description:
    "Bienvenido a CV Smart Access. Comienza tu proceso de orientación laboral de forma simple y accesible.",
};

export default function WelcomePage() {
  return <WelcomeScreen />;
}
