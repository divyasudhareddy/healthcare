import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page } from "../types";

interface LoginPageProps {
  onNavigate: (page: Page) => void;
}

export function LoginPage({ onNavigate }: LoginPageProps) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password");
      return;
    }
    try {
      const raw = localStorage.getItem("arogya_profile");
      if (!raw) {
        setError("No account found. Please register first.");
        return;
      }
      const profile = JSON.parse(raw);
      if (profile.email && profile.email !== email.trim()) {
        setError("Invalid email or password.");
        return;
      }
      if (profile.password && profile.password !== password) {
        setError("Invalid email or password.");
        return;
      }
      sessionStorage.setItem("arogya_session", "true");
      onNavigate("dashboard");
    } catch {
      setError("Login failed. Please try again.");
    }
  };

  const fieldBorderColor = (hasError: boolean) =>
    hasError ? "oklch(0.55 0.23 27)" : "oklch(0.88 0.04 175)";

  return (
    <div
      data-ocid="login.page"
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, oklch(0.95 0.05 175) 0%, oklch(0.99 0.01 195) 50%, oklch(0.97 0.03 155) 100%)",
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.52 0.14 175), transparent 70%)",
            transform: "translate(35%, -35%)",
          }}
        />
        <div
          className="absolute bottom-32 left-0 w-56 h-56 rounded-full opacity-15"
          style={{
            background:
              "radial-gradient(circle, oklch(0.62 0.18 155), transparent 70%)",
            transform: "translate(-30%, 20%)",
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-4 pt-6 max-w-lg mx-auto w-full">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sm"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5"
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
              className="text-sm font-bold font-display block"
              style={{ color: "oklch(0.28 0.1 175)" }}
            >
              {t("appName")}
            </span>
            <span className="text-xs" style={{ color: "oklch(0.52 0.08 175)" }}>
              {t("appTagline")}
            </span>
          </div>
        </div>
        <LanguageToggle />
      </header>

      {/* Main */}
      <main className="relative z-10 flex-1 flex flex-col justify-center px-4 pb-12 max-w-lg mx-auto w-full">
        {/* Icon + title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-8"
        >
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 shadow-card"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
            }}
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              className="w-11 h-11"
              aria-hidden="true"
            >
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
              <path
                d="M8 22H16L18 18L21 26L24 16L27 26L30 18L32 22H40"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1
            className="text-3xl font-bold font-display mb-1 text-center"
            style={{ color: "oklch(0.28 0.1 175)" }}
          >
            {t("loginTitle")}
          </h1>
          <p
            className="text-base text-center"
            style={{ color: "oklch(0.45 0.08 175)" }}
          >
            {t("loginSubtitle")}
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleLogin}
          className="space-y-4"
          noValidate
        >
          {/* Global error */}
          {error && (
            <motion.div
              data-ocid="login.error_state"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-4 rounded-xl border-2"
              style={{
                background: "oklch(0.97 0.06 27)",
                borderColor: "oklch(0.55 0.23 27)",
              }}
            >
              <AlertCircle size={18} style={{ color: "oklch(0.55 0.23 27)" }} />
              <p
                className="text-sm font-semibold"
                style={{ color: "oklch(0.4 0.15 27)" }}
              >
                {error}
              </p>
            </motion.div>
          )}

          {/* Email */}
          <div
            className="bg-white rounded-2xl p-5 shadow-sm border"
            style={{ borderColor: fieldBorderColor(!!error) }}
          >
            <label
              htmlFor="login-email"
              className="block text-base font-bold mb-3"
              style={{ color: "oklch(0.28 0.1 175)" }}
            >
              ✉️ {t("loginEmail")}
            </label>
            <input
              id="login-email"
              data-ocid="login.email.input"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="your@email.com"
              autoComplete="email"
              className="w-full rounded-xl border-2 bg-transparent px-4 py-3 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
              style={{
                borderColor: "oklch(0.88 0.04 175)",
                color: "oklch(0.2 0.06 175)",
                minHeight: "52px",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.88 0.04 175)";
              }}
            />
          </div>

          {/* Password */}
          <div
            className="bg-white rounded-2xl p-5 shadow-sm border"
            style={{ borderColor: fieldBorderColor(!!error) }}
          >
            <label
              htmlFor="login-password"
              className="block text-base font-bold mb-3"
              style={{ color: "oklch(0.28 0.1 175)" }}
            >
              🔒 {t("loginPassword")}
            </label>
            <div className="relative">
              <input
                id="login-password"
                data-ocid="login.password.input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Your password"
                autoComplete="current-password"
                className="w-full rounded-xl border-2 bg-transparent px-4 py-3 pr-12 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
                style={{
                  borderColor: "oklch(0.88 0.04 175)",
                  color: "oklch(0.2 0.06 175)",
                  minHeight: "52px",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.88 0.04 175)";
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg transition-colors"
                style={{ color: "oklch(0.52 0.08 175)" }}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            data-ocid="login.submit_button"
            className="w-full py-5 px-6 rounded-2xl text-lg font-bold font-display transition-all flex items-center justify-center gap-2 shadow-lg"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
              color: "oklch(0.99 0 0)",
              minHeight: "60px",
              boxShadow: "0 4px 20px oklch(0.52 0.14 175 / 0.35)",
            }}
          >
            {t("loginButton")} →
          </button>

          {/* Register link */}
          <div className="text-center pt-2">
            <button
              type="button"
              data-ocid="login.register.link"
              onClick={() => onNavigate("registration")}
              className="text-base font-medium transition-colors"
              style={{ color: "oklch(0.45 0.14 175)" }}
            >
              {t("loginRegisterLink").split("?")[0]}?{" "}
              <span
                className="font-bold underline"
                style={{ color: "oklch(0.38 0.14 175)" }}
              >
                Register
              </span>
            </button>
          </div>
        </motion.form>
      </main>
    </div>
  );
}
