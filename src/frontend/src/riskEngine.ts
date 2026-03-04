import type { Assessment, RiskLevel, RiskResult } from "./types";

export const SYMPTOM_WEIGHTS: Record<string, number> = {
  "chest pain": 30,
  "shortness of breath": 25,
  "breathing difficulty": 25,
  fever: 10,
  cough: 8,
  headache: 7,
  vomiting: 6,
  fatigue: 5,
  "loss of appetite": 5,
  diarrhea: 4,
};

// Aliases map variants to canonical symptom names
const SYMPTOM_ALIASES: Record<string, string> = {
  breathlessness: "shortness of breath",
  breath: "shortness of breath",
  "short of breath": "shortness of breath",
  "difficulty breathing": "breathing difficulty",
  "trouble breathing": "breathing difficulty",
  cold: "cough",
  coughing: "cough",
  "pain in chest": "chest pain",
  "chest tightness": "chest pain",
  "heart pain": "chest pain",
  tired: "fatigue",
  tiredness: "fatigue",
  weakness: "fatigue",
  weak: "fatigue",
  nausea: "vomiting",
  nauseous: "vomiting",
  "throwing up": "vomiting",
  "loose motion": "diarrhea",
  "loose motions": "diarrhea",
  "loose stool": "diarrhea",
  "stomach pain": "diarrhea",
  appetite: "loss of appetite",
  "no appetite": "loss of appetite",
  "not eating": "loss of appetite",
  temperature: "fever",
  "high temperature": "fever",
  "high fever": "fever",
  "body ache": "fatigue",
  "body pain": "fatigue",
  migraine: "headache",
  "head pain": "headache",
  "head ache": "headache",
};

export function extractSymptomsFromText(text: string): string[] {
  const lower = text.toLowerCase().trim();
  const found = new Set<string>();

  // First pass: check canonical symptom names
  for (const symptom of Object.keys(SYMPTOM_WEIGHTS)) {
    if (lower.includes(symptom)) {
      found.add(symptom);
    }
  }

  // Second pass: check aliases
  for (const [alias, canonical] of Object.entries(SYMPTOM_ALIASES)) {
    if (lower.includes(alias)) {
      found.add(canonical);
    }
  }

  return Array.from(found);
}

export function getRiskLevel(score: number): RiskLevel {
  if (score <= 25) return "Low";
  if (score <= 50) return "Moderate";
  if (score <= 75) return "High";
  return "Critical";
}

export function predictRisk(symptoms: string[]): RiskResult {
  const normalizedInput = symptoms.map((s) => s.toLowerCase().trim());

  // Match against canonical symptom weights (including aliases)
  const matchedSymptoms: string[] = [];
  let rawScore = 0;

  for (const input of normalizedInput) {
    // Direct match
    if (SYMPTOM_WEIGHTS[input] !== undefined) {
      if (!matchedSymptoms.includes(input)) {
        matchedSymptoms.push(input);
        rawScore += SYMPTOM_WEIGHTS[input];
      }
      continue;
    }

    // Alias resolution
    const canonical = SYMPTOM_ALIASES[input];
    if (canonical && SYMPTOM_WEIGHTS[canonical] !== undefined) {
      if (!matchedSymptoms.includes(canonical)) {
        matchedSymptoms.push(canonical);
        rawScore += SYMPTOM_WEIGHTS[canonical];
      }
    }
  }

  // If no symptoms matched but input exists, default low risk
  const score =
    matchedSymptoms.length === 0 && symptoms.length > 0
      ? 5
      : Math.min(rawScore, 100);

  const level = getRiskLevel(score);

  const matchedForExplanation =
    matchedSymptoms.length > 0
      ? matchedSymptoms
      : symptoms.length > 0
        ? symptoms
        : ["no specific symptoms identified"];

  const explanation = `Based on your symptoms: ${matchedForExplanation.join(", ")}. ${matchedSymptoms.length > 0 ? `These contributed ${rawScore > 100 ? 100 : rawScore} points to your risk score.` : "No high-risk symptoms were identified, but always monitor your health carefully."}`;

  const recommendation = getRecommendation(level);

  return { score, level, matchedSymptoms, explanation, recommendation };
}

function getRecommendation(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "Rest and monitor your symptoms. Stay hydrated. If symptoms worsen or persist beyond 3 days, see a doctor.";
    case "Moderate":
      return "Consult a doctor via teleconsultation. Call your state health helpline (104) for guidance.";
    case "High":
      return "Visit the nearest hospital or clinic as soon as possible for an in-person evaluation.";
    case "Critical":
      return "CALL AMBULANCE IMMEDIATELY — Dial 108 or 102. Your symptoms are potentially life-threatening. Stay calm and lie down.";
  }
}

// ── History persistence ──
const HISTORY_KEY = "triage_history";
const MAX_HISTORY = 20;

export function loadHistory(): Assessment[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Assessment[];
  } catch {
    return [];
  }
}

export function saveAssessment(assessment: Assessment): void {
  const history = loadHistory();
  const updated = [assessment, ...history].slice(0, MAX_HISTORY);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
}

export function clearHistory(): void {
  localStorage.removeItem(HISTORY_KEY);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
