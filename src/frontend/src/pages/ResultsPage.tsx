import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle2, Phone, RotateCcw, Save } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { NearbyHospitals } from "../components/NearbyHospitals";
import { RiskGauge } from "../components/RiskGauge";
import { useLanguage } from "../contexts/LanguageContext";
import { SYMPTOM_WEIGHTS, generateId, saveAssessment } from "../riskEngine";
import type { Page, RiskResult, UserProfile } from "../types";

interface ResultsPageProps {
  result: RiskResult;
  symptoms: string[];
  onNavigate: (page: Page) => void;
  userProfile?: UserProfile | null;
}

function getRiskStyle(level: RiskResult["level"]) {
  switch (level) {
    case "Low":
      return {
        bg: "oklch(0.95 0.06 155)",
        border: "oklch(0.62 0.18 155)",
        text: "oklch(0.28 0.1 155)",
        accent: "oklch(0.62 0.18 155)",
        emoji: "🟢",
      };
    case "Moderate":
      return {
        bg: "oklch(0.97 0.07 75)",
        border: "oklch(0.72 0.16 75)",
        text: "oklch(0.38 0.1 75)",
        accent: "oklch(0.72 0.16 75)",
        emoji: "🟡",
      };
    case "High":
      return {
        bg: "oklch(0.97 0.06 45)",
        border: "oklch(0.65 0.2 45)",
        text: "oklch(0.35 0.12 45)",
        accent: "oklch(0.65 0.2 45)",
        emoji: "🟠",
      };
    case "Critical":
      return {
        bg: "oklch(0.97 0.06 27)",
        border: "oklch(0.55 0.23 27)",
        text: "oklch(0.3 0.12 27)",
        accent: "oklch(0.55 0.23 27)",
        emoji: "🔴",
      };
  }
}

function getLevelLabel(level: RiskResult["level"]): string {
  const labels: Record<RiskResult["level"], string> = {
    Low: "Low",
    Moderate: "Moderate",
    High: "High",
    Critical: "Critical",
  };
  return labels[level];
}

export function ResultsPage({
  result,
  symptoms,
  onNavigate,
  userProfile,
}: ResultsPageProps) {
  const { t, language } = useLanguage();
  const [saved, setSaved] = useState(false);

  const style = getRiskStyle(result.level);

  const handleSave = () => {
    if (saved) return;
    saveAssessment({
      id: generateId(),
      timestamp: Date.now(),
      symptoms,
      score: result.score,
      level: result.level,
      explanation: result.explanation,
      recommendation: result.recommendation,
    });
    setSaved(true);
  };

  const selfCareTips = [
    "Rest at home and avoid strenuous activity",
    "Drink plenty of water and fluids",
    "Take paracetamol for fever/pain if needed",
    "Monitor symptoms — seek help if worsening",
    "Eat light, nutritious meals",
  ];

  return (
    <div
      data-ocid="results.page"
      className="min-h-screen bg-background flex flex-col page-enter"
    >
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-4 bg-card border-b border-border sticky top-0 z-10">
        <button
          type="button"
          onClick={() => onNavigate("symptom-entry")}
          className="touch-target w-12 h-12 flex items-center justify-center rounded-xl hover:bg-secondary transition-colors"
          aria-label={t("back")}
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-xl font-bold font-display">{t("resultsTitle")}</h1>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 max-w-lg mx-auto w-full space-y-5">
        {/* Profile summary card */}
        {userProfile && (
          <motion.div
            data-ocid="results.profile.card"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-xl px-4 py-3 border flex flex-wrap items-center gap-x-3 gap-y-1.5"
            style={{
              background: "oklch(0.95 0.04 175)",
              borderColor: "oklch(0.85 0.07 175)",
            }}
          >
            <span
              className="text-sm font-bold"
              style={{ color: "oklch(0.28 0.1 175)" }}
            >
              👤 {userProfile.name}
            </span>
            <span className="text-sm" style={{ color: "oklch(0.45 0.08 175)" }}>
              · Age {userProfile.age}
            </span>
            <span
              className="text-sm capitalize"
              style={{ color: "oklch(0.45 0.08 175)" }}
            >
              · {userProfile.gender}
            </span>
            {userProfile.conditions.length > 0 ? (
              <div className="flex flex-wrap gap-1 mt-0.5 w-full">
                {userProfile.conditions.map((c) => (
                  <span
                    key={c}
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.52 0.14 175)",
                      color: "white",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            ) : (
              <span
                className="text-xs"
                style={{ color: "oklch(0.55 0.05 175)" }}
              >
                · {t("profileNone")}
              </span>
            )}
          </motion.div>
        )}

        {/* Risk Gauge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-2xl p-6 shadow-card border border-border flex flex-col items-center"
        >
          <h2 className="text-lg font-semibold text-muted-foreground mb-4 uppercase tracking-wide text-sm">
            {t("riskScore")}
          </h2>
          <RiskGauge score={result.score} level={result.level} size={200} />
        </motion.div>

        {/* Symptom Breakdown */}
        {result.matchedSymptoms.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-card rounded-2xl p-5 shadow-card border border-border"
          >
            <h2 className="text-base font-bold font-display mb-4">
              📊 {t("symptomBreakdown")}
            </h2>
            <div className="space-y-3">
              {result.matchedSymptoms.map((symptom, idx) => {
                const weight = SYMPTOM_WEIGHTS[symptom] ?? 0;
                const percent = Math.round((weight / 100) * 100);
                return (
                  <motion.div
                    key={symptom}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.07 }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-semibold capitalize">
                        {symptom}
                      </span>
                      <span
                        className="text-sm font-bold"
                        style={{ color: style.accent }}
                      >
                        +{weight} pts
                      </span>
                    </div>
                    <Progress
                      value={percent}
                      className="h-2"
                      style={
                        {
                          "--progress-color": style.accent,
                        } as React.CSSProperties
                      }
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-card rounded-2xl p-5 shadow-card border border-border"
        >
          <h2 className="text-base font-bold font-display mb-3">
            💡 {t("whyPrediction")}
          </h2>
          <p className="text-base leading-relaxed text-foreground">
            {result.explanation}
          </p>
        </motion.div>

        {/* Recommendation Panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-2xl p-5 border-2 shadow-card"
          style={{
            background: style.bg,
            borderColor: style.border,
          }}
        >
          {/* Risk level header */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">{style.emoji}</span>
            <div>
              <h2
                className="text-lg font-bold font-display"
                style={{ color: style.text }}
              >
                {result.level === "Low" && t("recLowTitle")}
                {result.level === "Moderate" && t("recModerateTitle")}
                {result.level === "High" && t("recHighTitle")}
                {result.level === "Critical" && t("recCriticalTitle")}
              </h2>
              <p
                className="text-sm font-semibold"
                style={{ color: style.accent }}
              >
                {t("riskLevel")}: {getLevelLabel(result.level)}
              </p>
            </div>
          </div>

          {/* Low: Self-care tips */}
          {result.level === "Low" && (
            <ul className="space-y-2">
              {selfCareTips.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2 text-sm"
                  style={{ color: style.text }}
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: style.accent }}
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Moderate: Teleconsult */}
          {result.level === "Moderate" && (
            <div className="space-y-3">
              <p className="text-base" style={{ color: style.text }}>
                {result.recommendation}
              </p>
              <a
                href="tel:104"
                className="flex items-center gap-3 w-full py-4 px-5 rounded-xl font-bold text-base touch-target justify-center"
                style={{
                  background: style.accent,
                  color: "white",
                }}
              >
                <Phone size={20} />
                {t("callHelpline")}
              </a>
            </div>
          )}

          {/* High: Hospital info */}
          {result.level === "High" && (
            <div className="space-y-3">
              <p
                className="text-base font-semibold"
                style={{ color: style.text }}
              >
                {result.recommendation}
              </p>
              <NearbyHospitals
                style={style}
                language={language}
                riskLevel={result.level}
              />
              <a
                href="tel:104"
                className="flex items-center gap-3 w-full py-4 px-5 rounded-xl font-bold text-base touch-target justify-center"
                style={{ background: style.accent, color: "white" }}
              >
                <Phone size={20} />
                {t("callHelpline")}
              </a>
            </div>
          )}

          {/* Critical: Emergency */}
          {result.level === "Critical" && (
            <div className="space-y-4">
              <p className="text-base font-bold" style={{ color: style.text }}>
                ⚠️ {result.recommendation}
              </p>
              <a
                href="tel:108"
                className="flex items-center gap-3 w-full py-5 px-5 rounded-2xl font-bold text-lg touch-target justify-center pulse-ring-critical"
                style={{
                  background: style.accent,
                  color: "white",
                  minHeight: "64px",
                }}
              >
                <Phone size={24} />
                {t("callAmbulance")}
              </a>
              <div
                className="rounded-xl p-4 border"
                style={{ borderColor: style.border, background: "white" }}
              >
                <p
                  className="text-sm font-bold mb-2"
                  style={{ color: style.text }}
                >
                  🚨 Emergency Tips:
                </p>
                <ul className="text-sm space-y-1" style={{ color: style.text }}>
                  <li>• Stay calm and lie down flat</li>
                  <li>• Do not eat or drink anything</li>
                  <li>• Keep someone with you at all times</li>
                  <li>• Call 108 (Ambulance) or 102 immediately</li>
                </ul>
              </div>
              <NearbyHospitals
                style={style}
                language={language}
                riskLevel={result.level}
              />
            </div>
          )}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="flex flex-col gap-3"
        >
          <Button
            data-ocid="results.primary_button"
            onClick={handleSave}
            disabled={saved}
            className="w-full py-4 text-base font-semibold rounded-xl touch-target"
            style={{
              background: saved
                ? "oklch(0.88 0.03 175)"
                : "oklch(0.52 0.14 175)",
              color: saved ? "oklch(0.52 0.14 175)" : "oklch(0.99 0 0)",
              minHeight: "54px",
            }}
          >
            {saved ? (
              <>
                <CheckCircle2 size={18} className="mr-2 inline" />
                {t("savedSuccess")}
              </>
            ) : (
              <>
                <Save size={18} className="mr-2 inline" />
                {t("saveAssessment")}
              </>
            )}
          </Button>
          <Button
            data-ocid="results.secondary_button"
            onClick={() => onNavigate("dashboard")}
            variant="outline"
            className="w-full py-4 text-base font-semibold rounded-xl touch-target border-2"
            style={{ minHeight: "54px" }}
          >
            <RotateCcw size={18} className="mr-2 inline" />
            {t("newAssessment")}
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
