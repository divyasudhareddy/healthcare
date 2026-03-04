import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { AlertTriangle, Info, Phone, UserCog } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page } from "../types";

interface HelpPageProps {
  onNavigate: (page: Page) => void;
}

export function HelpPage({ onNavigate }: HelpPageProps) {
  const { t } = useLanguage();

  const helplines = [
    {
      name: t("nationalHealth"),
      number: "104",
      icon: "🏥",
      color: "oklch(0.52 0.14 175)",
    },
    {
      name: t("emergencyAmbulance"),
      number: "108",
      icon: "🚑",
      color: "oklch(0.55 0.23 27)",
    },
    {
      name: t("womenHelpline"),
      number: "1091",
      icon: "👩",
      color: "oklch(0.65 0.2 45)",
    },
    {
      name: t("childHelpline"),
      number: "1098",
      icon: "👶",
      color: "oklch(0.72 0.16 75)",
    },
  ];

  const howItWorksSteps = [
    { step: "1", text: t("step1"), icon: "✍️" },
    { step: "2", text: t("step2"), icon: "🧠" },
    { step: "3", text: t("step3"), icon: "📊" },
    { step: "4", text: t("step4"), icon: "💊" },
  ];

  return (
    <div
      data-ocid="help.page"
      className="min-h-screen bg-background flex flex-col page-enter"
    >
      {/* Header */}
      <header className="px-4 py-4 bg-card border-b border-border sticky top-0 z-10">
        <h1 className="text-xl font-bold font-display">{t("helpTitle")}</h1>
      </header>

      <main className="flex-1 px-4 py-6 pb-28 max-w-lg mx-auto w-full space-y-5">
        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-5 border-2"
          style={{
            background: "oklch(0.97 0.07 75)",
            borderColor: "oklch(0.72 0.16 75)",
          }}
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              size={24}
              className="flex-shrink-0 mt-0.5"
              style={{ color: "oklch(0.62 0.16 75)" }}
            />
            <div>
              <h2
                className="text-lg font-bold font-display mb-2"
                style={{ color: "oklch(0.35 0.12 75)" }}
              >
                ⚠️ {t("disclaimer")}
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.38 0.1 75)" }}
              >
                {t("disclaimerText")}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Helplines */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-5 shadow-card border border-border"
        >
          <h2 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
            <Phone size={20} style={{ color: "oklch(0.55 0.23 27)" }} />
            {t("helplines")}
          </h2>
          <div className="space-y-3">
            {helplines.map((helpline) => (
              <a
                key={helpline.number}
                href={`tel:${helpline.number}`}
                className="flex items-center justify-between p-4 rounded-xl border-2 transition-all hover:shadow-card touch-target"
                style={{
                  borderColor: helpline.color,
                  background: `${helpline.color}15`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{helpline.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {helpline.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-2xl font-black font-display"
                    style={{ color: helpline.color }}
                  >
                    {helpline.number}
                  </span>
                  <Phone size={16} style={{ color: helpline.color }} />
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* How it works accordion */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl shadow-card border border-border overflow-hidden"
        >
          <Accordion type="single" collapsible defaultValue="how">
            <AccordionItem value="how" className="border-none">
              <AccordionTrigger
                data-ocid="help.panel"
                className="px-5 py-4 text-lg font-bold font-display hover:no-underline"
              >
                <span className="flex items-center gap-2">
                  <Info size={20} style={{ color: "oklch(0.52 0.14 175)" }} />
                  {t("howItWorks")}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5">
                <div className="space-y-3">
                  {howItWorksSteps.map((step) => (
                    <div key={step.step} className="flex items-start gap-3">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                        style={{
                          background: "oklch(0.52 0.14 175)",
                          color: "white",
                        }}
                      >
                        {step.step}
                      </div>
                      <div className="flex items-start gap-2 pt-1">
                        <span className="text-lg leading-none">
                          {step.icon}
                        </span>
                        <p className="text-base text-foreground leading-relaxed">
                          {step.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="risk" className="border-t border-border">
              <AccordionTrigger
                data-ocid="help.panel"
                className="px-5 py-4 text-lg font-bold font-display hover:no-underline"
              >
                <span className="flex items-center gap-2">
                  <span>📊</span>
                  Risk Score Guide
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5">
                <div className="space-y-2">
                  {[
                    {
                      range: "0–25",
                      level: "Low",
                      desc: "Minor symptoms. Monitor at home.",
                      color: "oklch(0.62 0.18 155)",
                      bg: "oklch(0.95 0.06 155)",
                    },
                    {
                      range: "26–50",
                      level: "Moderate",
                      desc: "Consult a doctor or call 104.",
                      color: "oklch(0.72 0.16 75)",
                      bg: "oklch(0.97 0.07 75)",
                    },
                    {
                      range: "51–75",
                      level: "High",
                      desc: "Visit hospital soon.",
                      color: "oklch(0.65 0.2 45)",
                      bg: "oklch(0.97 0.06 45)",
                    },
                    {
                      range: "76–100",
                      level: "Critical",
                      desc: "Call ambulance — 108.",
                      color: "oklch(0.55 0.23 27)",
                      bg: "oklch(0.97 0.06 27)",
                    },
                  ].map((row) => (
                    <div
                      key={row.level}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: row.bg }}
                    >
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ background: row.color }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span
                            className="font-bold text-sm"
                            style={{ color: row.color }}
                          >
                            {row.range}
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            — {row.level}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {row.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="about" className="border-t border-border">
              <AccordionTrigger
                data-ocid="help.panel"
                className="px-5 py-4 text-lg font-bold font-display hover:no-underline"
              >
                <span className="flex items-center gap-2">
                  <span>ℹ️</span>
                  {t("about")}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5">
                <p className="text-base text-foreground leading-relaxed">
                  {t("aboutText")}
                </p>
                <div
                  className="mt-4 p-3 rounded-xl"
                  style={{ background: "oklch(0.93 0.04 175)" }}
                >
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "oklch(0.35 0.1 175)" }}
                  >
                    Version 2.0 • HealthCare
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    AI-powered health triage for rural communities
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>

        {/* Edit Profile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <button
            type="button"
            data-ocid="help.edit_profile.button"
            onClick={() => onNavigate("registration")}
            className="w-full flex items-center justify-center gap-2 py-4 px-5 rounded-2xl border-2 font-semibold text-base transition-all"
            style={{
              borderColor: "oklch(0.52 0.14 175)",
              color: "oklch(0.45 0.14 175)",
              background: "oklch(0.96 0.04 175)",
              minHeight: "54px",
            }}
          >
            <UserCog size={20} />
            {t("editProfile")}
          </button>
        </motion.div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center pb-2"
        >
          <p className="text-sm text-muted-foreground">
            For medical emergencies, always call{" "}
            <a
              href="tel:108"
              className="font-bold"
              style={{ color: "oklch(0.55 0.23 27)" }}
            >
              108
            </a>{" "}
            immediately
          </p>
        </motion.div>

        {/* Footer */}
        <footer className="text-center py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </footer>
      </main>
    </div>
  );
}
