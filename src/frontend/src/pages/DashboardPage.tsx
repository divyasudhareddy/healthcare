import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Camera,
  ClipboardList,
  Hospital,
  LogOut,
  Pencil,
  Stethoscope,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../contexts/LanguageContext";
import { loadHistory } from "../riskEngine";
import type { Assessment, Page, RiskLevel, UserProfile } from "../types";

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getRiskColor(level: RiskLevel): string {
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

function getRiskBg(level: RiskLevel): string {
  switch (level) {
    case "Low":
      return "oklch(0.95 0.06 155)";
    case "Moderate":
      return "oklch(0.97 0.07 75)";
    case "High":
      return "oklch(0.97 0.06 45)";
    case "Critical":
      return "oklch(0.97 0.06 27)";
  }
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const { t } = useLanguage();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [lastAssessment, setLastAssessment] = useState<Assessment | null>(null);
  const [popoverOpen, setPopoverOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("arogya_profile");
      if (raw) setProfile(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    const history = loadHistory();
    if (history.length > 0) setLastAssessment(history[0]);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("arogya_session");
    setPopoverOpen(false);
    onNavigate("login");
  };

  const quickActions = [
    {
      label: t("startAssessment"),
      icon: Stethoscope,
      page: "symptom-entry" as Page,
      color: "oklch(0.52 0.14 175)",
      bg: "oklch(0.93 0.06 175)",
      ocid: "dashboard.start_assessment.button",
    },
    {
      label: t("history"),
      icon: ClipboardList,
      page: "history" as Page,
      color: "oklch(0.62 0.18 155)",
      bg: "oklch(0.94 0.06 155)",
      ocid: "dashboard.history.button",
    },
    {
      label: t("hospitals"),
      icon: Hospital,
      page: "hospitals" as Page,
      color: "oklch(0.55 0.2 245)",
      bg: "oklch(0.94 0.05 245)",
      ocid: "dashboard.hospitals.button",
    },
    {
      label: t("photoUpload"),
      icon: Camera,
      page: "photo-upload" as Page,
      color: "oklch(0.65 0.18 45)",
      bg: "oklch(0.96 0.06 45)",
      ocid: "dashboard.photo_upload.button",
    },
  ];

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  })();

  return (
    <div
      data-ocid="dashboard.page"
      className="min-h-screen bg-background flex flex-col"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.95 0.05 175) 0%, oklch(0.98 0.01 195) 100%)",
      }}
    >
      {/* Top Header */}
      <header className="relative z-10 px-4 pt-6 pb-4 max-w-lg mx-auto w-full">
        <div className="flex items-center justify-between">
          {/* Logo + name */}
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
              }}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-6 h-6"
                aria-hidden="true"
              >
                <path
                  d="M12 20C12 20 3 14 3 8C3 5.791 4.791 4 7 4C8.602 4 10 4.964 10.82 6.388L12 8.25L13.18 6.388C14 4.964 15.398 4 17 4C19.209 4 21 5.791 21 8C21 14 12 20 12 20Z"
                  fill="white"
                  fillOpacity="0.8"
                />
                <path
                  d="M4 11H8L9 9L10.5 13L12 8L13.5 13L15 9L16 11H20"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span
                className="text-base font-bold font-display block"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                {t("appName")}
              </span>
              <span
                className="text-xs"
                style={{ color: "oklch(0.52 0.08 175)" }}
              >
                {t("appTagline")}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageToggle />

            {/* Profile icon */}
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  data-ocid="dashboard.profile_icon.button"
                  className="w-11 h-11 rounded-full flex items-center justify-center text-base font-bold shadow-card transition-all hover:shadow-card-hover"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.42 0.16 175))",
                    color: "white",
                    minWidth: "44px",
                    minHeight: "44px",
                  }}
                  aria-label="Profile menu"
                >
                  {profile ? getInitials(profile.name) : "?"}
                </button>
              </PopoverTrigger>
              <PopoverContent
                data-ocid="dashboard.profile.popover"
                className="w-72 p-0 rounded-2xl overflow-hidden shadow-card-hover border-0"
                align="end"
              >
                {/* Profile header */}
                <div
                  className="p-5"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.42 0.16 175))",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold bg-white/20 text-white">
                      {profile ? getInitials(profile.name) : "?"}
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white">
                        {profile?.name || "User"}
                      </p>
                      <p className="text-sm text-white/80">
                        {profile?.age ? `Age ${profile.age}` : ""} ·{" "}
                        {profile?.gender || ""}
                      </p>
                    </div>
                  </div>
                  {/* Blood group */}
                  {profile?.bloodGroup && (
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className="px-3 py-1 rounded-full text-sm font-bold"
                        style={{
                          background: "oklch(0.55 0.23 27)",
                          color: "white",
                        }}
                      >
                        🩸 {profile.bloodGroup}
                      </span>
                    </div>
                  )}
                </div>

                {/* Conditions */}
                {profile?.conditions && profile.conditions.length > 0 && (
                  <div className="px-5 py-3 border-b border-border">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Conditions
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {profile.conditions.map((c) => (
                        <span
                          key={c}
                          className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{
                            background: "oklch(0.93 0.04 175)",
                            color: "oklch(0.35 0.1 175)",
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="p-3 space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPopoverOpen(false);
                      onNavigate("registration");
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors hover:bg-secondary touch-target text-left"
                    style={{ color: "oklch(0.38 0.1 175)" }}
                  >
                    <Pencil size={18} /> {t("editProfile")}
                  </button>
                  <button
                    type="button"
                    data-ocid="dashboard.logout.button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors hover:bg-destructive/10 touch-target text-left"
                    style={{ color: "oklch(0.55 0.23 27)" }}
                  >
                    <LogOut size={18} /> {t("logout")}
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 pb-28 max-w-lg mx-auto w-full space-y-5">
        {/* Welcome + Profile Card */}
        <motion.div
          data-ocid="dashboard.profile.card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl p-5 shadow-card overflow-hidden relative"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.14 175) 0%, oklch(0.42 0.16 175) 100%)",
          }}
        >
          {/* Decorative circle */}
          <div
            className="absolute right-0 top-0 w-40 h-40 rounded-full opacity-10"
            style={{ background: "white", transform: "translate(30%, -30%)" }}
          />
          <div
            className="absolute right-8 bottom-0 w-24 h-24 rounded-full opacity-10"
            style={{ background: "white", transform: "translateY(40%)" }}
          />

          <div className="relative z-10">
            <p className="text-sm text-white/70 font-medium mb-1">
              {greeting} 👋
            </p>
            <h2 className="text-2xl font-bold font-display text-white mb-3">
              {profile?.name || "Welcome"}
            </h2>
            <div className="flex items-center gap-3 flex-wrap">
              {/* Blood group badge */}
              {profile?.bloodGroup && (
                <span
                  className="px-3 py-1.5 rounded-full text-sm font-bold"
                  style={{ background: "oklch(0.55 0.23 27)", color: "white" }}
                >
                  🩸 {profile.bloodGroup}
                </span>
              )}
              {profile?.age && (
                <span className="px-3 py-1.5 rounded-full text-sm font-semibold bg-white/20 text-white">
                  Age {profile.age}
                </span>
              )}
              {profile?.gender && (
                <span className="px-3 py-1.5 rounded-full text-sm font-semibold bg-white/20 text-white capitalize">
                  {profile.gender}
                </span>
              )}
            </div>
            {profile?.conditions && profile.conditions.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {profile.conditions.slice(0, 3).map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2 py-0.5 rounded-full font-medium bg-white/15 text-white/90"
                  >
                    {c}
                  </span>
                ))}
                {profile.conditions.length > 3 && (
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-white/15 text-white/90">
                    +{profile.conditions.length - 3} more
                  </span>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Quick Actions Grid */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h3
            className="text-base font-bold font-display mb-3"
            style={{ color: "oklch(0.28 0.1 175)" }}
          >
            {t("dashboardQuickActions")}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.page}
                  type="button"
                  data-ocid={action.ocid}
                  onClick={() => onNavigate(action.page)}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white rounded-2xl p-4 shadow-card border border-border flex flex-col items-start gap-3 transition-all hover:shadow-card-hover touch-target"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: action.bg }}
                  >
                    <Icon size={22} style={{ color: action.color }} />
                  </div>
                  <span
                    className="text-sm font-bold text-left"
                    style={{ color: "oklch(0.28 0.08 175)" }}
                  >
                    {action.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Last Assessment */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-2xl p-5 shadow-card border border-border"
        >
          <h3
            className="text-base font-bold font-display mb-3"
            style={{ color: "oklch(0.28 0.1 175)" }}
          >
            📊 {t("dashboardLastAssessment")}
          </h3>
          {lastAssessment ? (
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <p className="text-xs text-muted-foreground font-medium mb-2">
                  {formatDate(lastAssessment.timestamp)}
                </p>
                <div className="flex items-center gap-3">
                  <span
                    className="text-4xl font-black font-display"
                    style={{ color: getRiskColor(lastAssessment.level) }}
                  >
                    {lastAssessment.score}
                  </span>
                  <span
                    className="px-3 py-1 rounded-full text-sm font-bold border"
                    style={{
                      background: getRiskBg(lastAssessment.level),
                      color: getRiskColor(lastAssessment.level),
                      borderColor: getRiskColor(lastAssessment.level),
                    }}
                  >
                    {lastAssessment.level}
                  </span>
                </div>
                {lastAssessment.symptoms.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {lastAssessment.symptoms.slice(0, 3).map((s) => (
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
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate("history")}
                className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-secondary"
                style={{
                  borderColor: "oklch(0.52 0.14 175)",
                  color: "oklch(0.45 0.14 175)",
                }}
              >
                View All
              </button>
            </div>
          ) : (
            <div
              data-ocid="dashboard.assessment.empty_state"
              className="flex flex-col items-center py-4 text-center"
            >
              <p className="text-muted-foreground text-sm mb-3">
                {t("dashboardNoAssessment")}
              </p>
              <button
                type="button"
                onClick={() => onNavigate("symptom-entry")}
                className="px-5 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={{ background: "oklch(0.52 0.14 175)", color: "white" }}
              >
                {t("startAssessment")}
              </button>
            </div>
          )}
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
