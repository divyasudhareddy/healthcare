export type Page =
  | "home"
  | "registration"
  | "login"
  | "dashboard"
  | "symptom-entry"
  | "confirmation"
  | "results"
  | "history"
  | "help"
  | "hospitals"
  | "photo-upload";

export interface UserProfile {
  name: string;
  age: number;
  gender: "male" | "female" | "other";
  bloodGroup: string;
  conditions: string[];
  email?: string;
  password?: string;
}

export type Language = "en" | "te";

export type RiskLevel = "Low" | "Moderate" | "High" | "Critical";

export interface RiskResult {
  score: number;
  level: RiskLevel;
  matchedSymptoms: string[];
  explanation: string;
  recommendation: string;
}

export interface Assessment {
  id: string;
  timestamp: number;
  symptoms: string[];
  score: number;
  level: RiskLevel;
  explanation: string;
  recommendation: string;
}

export interface PhotoEntry {
  id: string;
  dataUrl: string;
  uploadedAt: number;
  description: string;
}
