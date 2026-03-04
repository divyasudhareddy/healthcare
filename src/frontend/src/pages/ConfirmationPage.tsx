import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle, ArrowLeft, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page } from "../types";

interface ConfirmationPageProps {
  symptoms: string[];
  onNavigate: (page: Page) => void;
  onUpdateSymptoms: (symptoms: string[]) => void;
}

export function ConfirmationPage({
  symptoms: initialSymptoms,
  onNavigate,
  onUpdateSymptoms,
}: ConfirmationPageProps) {
  const { t } = useLanguage();
  const [symptoms, setSymptoms] = useState<string[]>(initialSymptoms);
  const [addInput, setAddInput] = useState("");

  const removeSymptom = (idx: number) => {
    setSymptoms((prev) => prev.filter((_, i) => i !== idx));
  };

  const addSymptom = () => {
    const trimmed = addInput.trim().toLowerCase();
    if (trimmed && !symptoms.includes(trimmed)) {
      setSymptoms((prev) => [...prev, trimmed]);
      setAddInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") addSymptom();
  };

  const handleContinue = () => {
    onUpdateSymptoms(symptoms);
    onNavigate("results");
  };

  const hasSymptoms = symptoms.length > 0;

  return (
    <div
      data-ocid="confirm.page"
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
        <h1 className="text-xl font-bold font-display">{t("confirmTitle")}</h1>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 max-w-lg mx-auto w-full">
        {!hasSymptoms ? (
          /* No symptoms warning */
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center py-12 text-center gap-5"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.97 0.06 75)" }}
            >
              <AlertCircle size={36} style={{ color: "oklch(0.65 0.2 45)" }} />
            </div>
            <div>
              <h2
                className="text-2xl font-bold font-display mb-2"
                style={{ color: "oklch(0.35 0.12 45)" }}
              >
                No Symptoms Detected
              </h2>
              <p className="text-base text-muted-foreground">
                {t("noSymptoms")}
              </p>
            </div>
            <Button
              data-ocid="confirm.cancel_button"
              onClick={() => onNavigate("symptom-entry")}
              variant="outline"
              className="touch-target text-base font-semibold rounded-xl px-8 py-3"
            >
              ← {t("editButton")}
            </Button>
          </motion.div>
        ) : (
          <>
            {/* Understood label */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mb-6"
            >
              <div
                className="flex items-center gap-2 p-4 rounded-xl border-2 mb-4"
                style={{
                  background: "oklch(0.95 0.06 155)",
                  borderColor: "oklch(0.62 0.18 155)",
                }}
              >
                <span className="text-2xl">✅</span>
                <p
                  className="text-base font-semibold"
                  style={{ color: "oklch(0.28 0.1 155)" }}
                >
                  {t("weUnderstood")}
                </p>
              </div>

              {/* Symptom chips */}
              <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                  {symptoms.map((symptom, idx) => (
                    <motion.div
                      key={symptom}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ delay: idx * 0.06 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full border-2 font-semibold text-sm"
                      style={{
                        background: "oklch(0.93 0.04 175)",
                        borderColor: "oklch(0.52 0.14 175)",
                        color: "oklch(0.28 0.1 175)",
                      }}
                    >
                      <span className="capitalize">{symptom}</span>
                      <button
                        type="button"
                        onClick={() => removeSymptom(idx)}
                        className="rounded-full w-5 h-5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`${t("removeSymptom")} ${symptom}`}
                      >
                        <X size={12} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Add more symptoms */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                Add more
              </p>
              <div className="flex gap-2">
                <Input
                  value={addInput}
                  onChange={(e) => setAddInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("addMore")}
                  className="flex-1 text-base border-2 h-12"
                />
                <Button
                  onClick={addSymptom}
                  disabled={!addInput.trim()}
                  className="h-12 px-4 rounded-lg"
                  style={{
                    background: "oklch(0.52 0.14 175)",
                    color: "oklch(0.99 0 0)",
                  }}
                >
                  <Plus size={20} />
                </Button>
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col gap-3"
            >
              <Button
                data-ocid="confirm.primary_button"
                onClick={handleContinue}
                className="w-full py-5 text-lg font-bold font-display rounded-xl touch-target"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
                  color: "oklch(0.99 0 0)",
                  minHeight: "60px",
                }}
              >
                {t("continueButton")} →
              </Button>
              <Button
                data-ocid="confirm.cancel_button"
                onClick={() => onNavigate("symptom-entry")}
                variant="outline"
                className="w-full py-4 text-base font-semibold rounded-xl touch-target border-2"
                style={{ minHeight: "54px" }}
              >
                ← {t("editButton")}
              </Button>
            </motion.div>
          </>
        )}
      </main>
    </div>
  );
}
