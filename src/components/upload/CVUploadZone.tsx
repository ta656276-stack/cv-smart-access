"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatFileSize } from "@/lib/utils";
import {
  Upload,
  FileText,
  CheckCircle,
  AlertCircle,
  X,
  ArrowRight,
  Loader2,
} from "lucide-react";

type UploadState = "idle" | "dragging" | "uploading" | "success" | "error";

const ACCEPTED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export default function CVUploadZone() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<UploadState>("idle");
  const [file, setFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [progress, setProgress] = useState(0);

  const validateFile = (f: File): string | null => {
    if (!ACCEPTED_TYPES.includes(f.type) && !ACCEPTED_EXTENSIONS.some((ext) => f.name.toLowerCase().endsWith(ext))) {
      return "Formato no válido. Usa PDF, DOC o DOCX.";
    }
    if (f.size > MAX_SIZE_BYTES) {
      return `El archivo es demasiado grande. Máximo 10 MB (tu archivo: ${formatFileSize(f.size)}).`;
    }
    return null;
  };

  const handleFile = useCallback((f: File) => {
    const error = validateFile(f);
    if (error) {
      setErrorMsg(error);
      setState("error");
      return;
    }
    setFile(f);
    setState("idle");
    setErrorMsg("");
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setState("idle");
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile]
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) handleFile(selected);
  };

  const handleUpload = async () => {
    if (!file) return;
    setState("uploading");
    setProgress(0);

    // Simulate upload progress (replace with real API call)
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((r) => setTimeout(r, 120));
      setProgress(i);
    }

    setState("success");
  };

  const handleReset = () => {
    setFile(null);
    setState("idle");
    setErrorMsg("");
    setProgress(0);
    if (inputRef.current) inputRef.current.value = "";
  };

  const isDropping = state === "dragging";

  return (
    <div className="space-y-6">
      {/* Drop zone */}
      <motion.div
        animate={{
          borderColor: isDropping
            ? "oklch(0.44 0.19 240)"
            : state === "success"
            ? "oklch(0.60 0.15 150)"
            : state === "error"
            ? "oklch(0.55 0.24 27)"
            : "oklch(0.85 0.01 240)",
          backgroundColor: isDropping
            ? "oklch(0.52 0.19 240 / 5%)"
            : "transparent",
        }}
        transition={{ duration: 0.2 }}
        onDragOver={(e) => {
          e.preventDefault();
          setState("dragging");
        }}
        onDragLeave={() => setState("idle")}
        onDrop={handleDrop}
        onClick={() => !file && inputRef.current?.click()}
        role="region"
        aria-label="Zona para subir CV"
        className="border-4 border-dashed rounded-3xl p-12 md:p-16 text-center cursor-pointer transition-all duration-200 min-h-[320px] flex flex-col items-center justify-center"
        id="cv-dropzone"
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={handleInputChange}
          aria-label="Seleccionar archivo de currículum"
          id="cv-file-input"
        />

        <AnimatePresence mode="wait">
          {/* No file selected */}
          {!file && state !== "error" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="space-y-6"
            >
              <div
                className={`w-24 h-24 rounded-3xl mx-auto flex items-center justify-center transition-colors ${
                  isDropping ? "gradient-brand" : "bg-primary/10"
                }`}
              >
                <Upload
                  className={`w-12 h-12 ${
                    isDropping ? "text-white" : "text-primary"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground mb-3">
                  {isDropping
                    ? "¡Suelta aquí tu archivo!"
                    : "Arrastra tu CV aquí"}
                </p>
                <p className="text-xl text-muted-foreground mb-6">
                  o haz clic para seleccionar desde tu dispositivo
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["PDF", "DOC", "DOCX"].map((ext) => (
                    <Badge
                      key={ext}
                      variant="secondary"
                      className="text-lg px-4 py-1.5 font-semibold"
                    >
                      {ext}
                    </Badge>
                  ))}
                  <Badge
                    variant="outline"
                    className="text-lg px-4 py-1.5 text-muted-foreground"
                  >
                    Máx. 10 MB
                  </Badge>
                </div>
              </div>
            </motion.div>
          )}

          {/* Error state */}
          {state === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="w-24 h-24 rounded-3xl mx-auto flex items-center justify-center bg-destructive/10">
                <AlertCircle
                  className="w-12 h-12 text-destructive"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive mb-2">
                  Archivo no válido
                </p>
                <p className="text-xl text-muted-foreground" role="alert">
                  {errorMsg}
                </p>
              </div>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  handleReset();
                }}
                variant="outline"
                size="lg"
                className="text-xl font-semibold h-14 px-8 rounded-xl"
                id="upload-retry-btn"
              >
                Intentar de nuevo
              </Button>
            </motion.div>
          )}

          {/* File selected — ready to upload */}
          {file && state === "idle" && (
            <motion.div
              key="ready"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5 w-full max-w-md mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-24 h-24 rounded-3xl mx-auto flex items-center justify-center bg-primary/10">
                <FileText
                  className="w-12 h-12 text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="bg-muted/50 rounded-2xl p-5 border-2 border-border flex items-start gap-4">
                <FileText
                  className="w-8 h-8 text-primary mt-1 shrink-0"
                  aria-hidden="true"
                />
                <div className="text-left min-w-0 flex-1">
                  <p className="text-xl font-bold text-foreground truncate">
                    {file.name}
                  </p>
                  <p className="text-lg text-muted-foreground">
                    {formatFileSize(file.size)}
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors shrink-0"
                  aria-label="Eliminar archivo seleccionado"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xl font-semibold text-green-600 dark:text-green-400">
                ✓ Archivo listo para subir
              </p>
            </motion.div>
          )}

          {/* Uploading */}
          {state === "uploading" && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 w-full max-w-sm mx-auto"
            >
              <div className="w-24 h-24 rounded-3xl mx-auto flex items-center justify-center gradient-brand">
                <Loader2
                  className="w-12 h-12 text-white animate-spin"
                  aria-hidden="true"
                />
              </div>
              <p className="text-2xl font-bold text-foreground" role="status" aria-live="polite">
                Subiendo tu CV... {progress}%
              </p>
              <div
                className="w-full bg-muted rounded-full h-4 overflow-hidden"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <motion.div
                  className="h-full gradient-brand"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </motion.div>
          )}

          {/* Success */}
          {state === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                className="w-24 h-24 rounded-full mx-auto flex items-center justify-center bg-green-100 dark:bg-green-950/40"
              >
                <CheckCircle
                  className="w-14 h-14 text-green-600 dark:text-green-400"
                  aria-hidden="true"
                />
              </motion.div>
              <p className="text-2xl font-bold text-foreground" role="status">
                ¡CV subido con éxito!
              </p>
              <p className="text-xl text-muted-foreground">
                Tu currículum está guardado de forma segura.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action buttons below the dropzone */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {file && state === "idle" && (
          <Button
            onClick={handleUpload}
            size="lg"
            className="text-2xl font-bold h-16 px-12 rounded-2xl shadow-lg w-full"
            id="upload-submit-btn"
          >
            <Upload className="mr-3 w-6 h-6" aria-hidden="true" />
            Subir mi CV
          </Button>
        )}

        {state === "success" && (
          <>
            <Button
              onClick={() => router.push("/onboarding")}
              size="lg"
              className="text-xl font-bold h-16 px-10 rounded-2xl shadow-lg w-full sm:w-auto"
              id="upload-next-btn"
            >
              Continuar al cuestionario
              <ArrowRight className="ml-3 w-6 h-6" aria-hidden="true" />
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="text-xl font-semibold h-16 px-8 rounded-2xl w-full sm:w-auto border-2"
              id="upload-another-btn"
            >
              Subir otro archivo
            </Button>
          </>
        )}
      </div>

      {/* Accessibility note */}
      <p className="text-center text-lg text-muted-foreground">
        ¿Necesitas ayuda?{" "}
        <button
          onClick={() => inputRef.current?.click()}
          className="text-primary underline underline-offset-4 font-semibold hover:text-primary/80 transition-colors"
          id="upload-help-link"
        >
          Haz clic aquí para seleccionar tu archivo
        </button>
      </p>
    </div>
  );
}
