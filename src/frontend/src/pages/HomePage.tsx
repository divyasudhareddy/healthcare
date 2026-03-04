import { Activity, Stethoscope } from "lucide-react";
import { motion } from "motion/react";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page } from "../types";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  return (
    <div
      data-ocid="home.page"
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, oklch(0.95 0.05 175) 0%, oklch(0.99 0.01 195) 50%, oklch(0.97 0.03 155) 100%)",
      }}
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.52 0.14 175), transparent 70%)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div
          className="absolute bottom-20 left-0 w-48 h-48 rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.18 155), transparent 70%)",
            transform: "translate(-30%, 20%)",
          }}
        />
        {/* Grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          role="presentation"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="oklch(0.52 0.14 175)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Header with language toggle */}
      <header className="relative z-10 flex justify-end p-4 pt-6">
        <LanguageToggle />
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-8">
        {/* Logo + App Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center mb-10"
        >
          {/* App Icon */}
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 shadow-card"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
            }}
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-14 h-14"
              aria-hidden="true"
              role="presentation"
            >
              {/* Heart shape */}
              <path
                d="M24 40C24 40 6 28 6 16C6 11.582 9.582 8 14 8C17.204 8 20 9.928 21.64 12.776L24 16L26.36 12.776C28 9.928 30.796 8 34 8C38.418 8 42 11.582 42 16C42 28 24 40 24 40Z"
                fill="white"
                fillOpacity="0.25"
              />
              <path
                d="M24 38C24 38 7 26.5 7 16C7 12.134 10.134 9 14 9C17.042 9 19.646 10.826 21.196 13.562L24 18.5L26.804 13.562C28.354 10.826 30.958 9 34 9C37.866 9 41 12.134 41 16C41 26.5 24 38 24 38Z"
                fill="white"
                fillOpacity="0.6"
              />
              {/* Pulse line */}
              <path
                d="M8 22H16L18 18L21 26L24 16L27 26L30 18L32 22H40"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* App name */}
          <h1
            className="text-4xl font-bold font-display text-center mb-2"
            style={{ color: "oklch(0.28 0.1 175)" }}
          >
            {t("appName")}
          </h1>

          {/* Tagline */}
          <p
            className="text-base text-center font-medium flex items-center gap-2"
            style={{ color: "oklch(0.45 0.08 175)" }}
          >
            <Activity size={16} />
            {t("appTagline")}
          </p>
        </motion.div>

        {/* Description card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="w-full max-w-sm bg-card rounded-2xl p-5 mb-8 shadow-card border border-border"
        >
          <p
            className="text-center text-base leading-relaxed"
            style={{ color: "oklch(0.38 0.05 175)" }}
          >
            {t("voicePrompt")}?
          </p>
          <p
            className="text-center text-sm mt-2"
            style={{ color: "oklch(0.52 0.03 200)" }}
          >
            {t("appDescription")}
          </p>
        </motion.div>

        {/* Start Assessment CTA */}
        <motion.button
          data-ocid="home.primary_button"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate("symptom-entry")}
          className="w-full max-w-sm py-5 px-8 rounded-2xl text-xl font-bold font-display shadow-card-hover transition-all flex items-center justify-center gap-3"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
            color: "oklch(0.99 0 0)",
            minHeight: "64px",
          }}
        >
          <Stethoscope size={26} />
          {t("startAssessment")}
        </motion.button>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex gap-6 mt-10"
        >
          {[
            { value: "10+", label: "Symptoms" },
            { value: "4", label: "Risk Levels" },
            { value: "Free", label: "& Accessible" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span
                className="text-2xl font-bold font-display"
                style={{ color: "oklch(0.52 0.14 175)" }}
              >
                {stat.value}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "oklch(0.52 0.03 200)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </main>

      {/* Footer spacer for bottom nav */}
      <div className="h-20" />
    </div>
  );
}
