import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ClipboardList, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { clearHistory, loadHistory } from "../riskEngine";
import type { Assessment, RiskLevel } from "../types";

function getRiskBadgeStyle(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "bg-risk-low-bg text-risk-low-text border-risk-low";
    case "Moderate":
      return "bg-risk-moderate-bg text-risk-moderate-text border-risk-moderate";
    case "High":
      return "bg-risk-high-bg text-risk-high-text border-risk-high";
    case "Critical":
      return "bg-risk-critical-bg text-risk-critical-text border-risk-critical";
  }
}

function getRiskScoreColor(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "oklch(0.62 0.18 155)";
    case "Moderate":
      return "oklch(0.72 0.16 75)";
    case "High":
      return "oklch(0.65 0.2 45)";
    case "Critical":
      return "oklch(0.55 0.23 27)";
  }
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function HistoryPage() {
  const { t } = useLanguage();
  const [history, setHistory] = useState<Assessment[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
    setDialogOpen(false);
  };

  return (
    <div
      data-ocid="history.page"
      className="min-h-screen bg-background flex flex-col page-enter"
    >
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 bg-card border-b border-border sticky top-0 z-10">
        <h1 className="text-xl font-bold font-display">{t("historyTitle")}</h1>

        {history.length > 0 && (
          <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger asChild>
              <Button
                data-ocid="history.delete_button"
                variant="outline"
                size="sm"
                className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground touch-target"
              >
                <Trash2 size={16} className="mr-1" />
                {t("clearHistory")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              data-ocid="history.dialog"
              className="max-w-xs mx-auto"
            >
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display">
                  {t("clearHistory")}
                </AlertDialogTitle>
                <AlertDialogDescription>
                  {t("clearHistoryConfirm")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <Button
                  data-ocid="history.cancel_button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  className="touch-target"
                >
                  {t("cancelDelete")}
                </Button>
                <Button
                  data-ocid="history.confirm_button"
                  variant="destructive"
                  onClick={handleClearHistory}
                  className="touch-target"
                >
                  {t("confirmDelete")}
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </header>

      <main className="flex-1 px-4 py-5 pb-28 max-w-lg mx-auto w-full">
        {history.length === 0 ? (
          <motion.div
            data-ocid="history.empty_state"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
              style={{ background: "oklch(0.93 0.04 175)" }}
            >
              <ClipboardList
                size={36}
                style={{ color: "oklch(0.52 0.14 175)" }}
              />
            </div>
            <h2 className="text-xl font-bold font-display mb-2">
              {t("historyTitle")}
            </h2>
            <p className="text-base text-muted-foreground max-w-xs">
              {t("noHistory")}
            </p>
          </motion.div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground font-medium">
              {history.length} assessment{history.length !== 1 ? "s" : ""}{" "}
              recorded
            </p>
            <AnimatePresence>
              {history.slice(0, 20).map((assessment, idx) => (
                <motion.article
                  key={assessment.id}
                  data-ocid={`history.item.${idx + 1}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-card rounded-2xl p-4 shadow-card border border-border"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground font-medium mb-1">
                        {t("assessmentOn")} {formatDate(assessment.timestamp)}
                      </p>
                      <div className="flex items-center gap-3">
                        {/* Score */}
                        <span
                          className="text-3xl font-black font-display"
                          style={{ color: getRiskScoreColor(assessment.level) }}
                        >
                          {assessment.score}
                        </span>
                        {/* Level badge */}
                        <span
                          className={`text-sm font-bold px-3 py-1 rounded-full border ${getRiskBadgeStyle(assessment.level)}`}
                        >
                          {t(assessment.level as Parameters<typeof t>[0])}
                        </span>
                      </div>
                    </div>

                    {/* Risk level indicator */}
                    <div
                      className="w-3 h-3 rounded-full mt-2 flex-shrink-0"
                      style={{
                        background: getRiskScoreColor(assessment.level),
                      }}
                    />
                  </div>

                  {/* Symptoms */}
                  {assessment.symptoms.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                        {t("symptoms")}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {assessment.symptoms.slice(0, 4).map((s) => (
                          <span
                            key={s}
                            className="text-xs px-2 py-0.5 rounded-full font-medium capitalize"
                            style={{
                              background: "oklch(0.93 0.04 175)",
                              color: "oklch(0.35 0.1 175)",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                        {assessment.symptoms.length > 4 && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{
                              background: "oklch(0.93 0.04 175)",
                              color: "oklch(0.52 0.14 175)",
                            }}
                          >
                            +{assessment.symptoms.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
