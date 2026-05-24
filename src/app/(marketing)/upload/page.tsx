import type { Metadata } from "next";
import CVUploadZone from "@/components/upload/CVUploadZone";

export const metadata: Metadata = {
  title: "Subir mi CV",
  description:
    "Sube tu currículum vitae de forma sencilla. Formatos aceptados: PDF, DOC y DOCX.",
};

export default function UploadPage() {
  return (
    <div className="py-16 px-4">
      <div className="container mx-auto max-w-3xl">
        {/* Page header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-5">
            Sube tu currículum
          </h1>
          <p className="text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Selecciona o arrastra tu CV. Aceptamos{" "}
            <strong className="text-foreground">PDF</strong>,{" "}
            <strong className="text-foreground">DOC</strong> y{" "}
            <strong className="text-foreground">DOCX</strong>.
          </p>
        </div>

        <CVUploadZone />
      </div>
    </div>
  );
}
