// ─────────────────────────────────────────────
// Tipos compartidos de CV Smart Access
// ─────────────────────────────────────────────

export type CVStatus = "PENDING" | "PROCESSING" | "READY" | "ERROR";

export interface UserProfile {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  avatarUrl?: string;
}

export interface CVFile {
  id: string;
  userId: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  status: CVStatus;
  createdAt: Date;
}

export interface QuestionnaireData {
  fullName?: string;
  age?: number;
  location?: string;
  yearsExp?: number;
  lastRole?: string;
  targetArea?: string;
  availability?: string;
}

export type WizardStep = 1 | 2 | 3;

export interface WizardState {
  currentStep: WizardStep;
  data: QuestionnaireData;
  isComplete: boolean;
}

export type AvailabilityOption =
  | "IMMEDIATE"
  | "ONE_MONTH"
  | "THREE_MONTHS"
  | "EXPLORING";

export type TargetAreaOption =
  | "TECHNOLOGY"
  | "ADMINISTRATION"
  | "SALES"
  | "EDUCATION"
  | "HEALTH"
  | "OTHER";
