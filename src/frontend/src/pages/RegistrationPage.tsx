import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertCircle, User, UserRound, Users } from "lucide-react";
import type { Variants } from "motion/react";
import { motion } from "motion/react";
import { useState } from "react";
import { LanguageToggle } from "../components/LanguageToggle";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page, UserProfile } from "../types";

interface RegistrationPageProps {
  onNavigate: (page: Page) => void;
  onProfileSave: (profile: UserProfile) => void;
}

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const CONDITIONS_CONFIG = [
  { key: "Diabetes", translationKey: "profileDiabetes" as const, icon: "🩺" },
  {
    key: "High Blood Pressure",
    translationKey: "profileBP" as const,
    icon: "💉",
  },
  { key: "Heart Disease", translationKey: "profileHeart" as const, icon: "❤️" },
  { key: "Asthma", translationKey: "profileAsthma" as const, icon: "🌬️" },
  {
    key: "Thyroid Disorder",
    translationKey: "profileThyroid" as const,
    icon: "🦋",
  },
  {
    key: "Kidney Disease",
    translationKey: "profileKidney" as const,
    icon: "🫘",
  },
  { key: "Arthritis", translationKey: "profileArthritis" as const, icon: "🦴" },
  {
    key: "Other",
    translationKey: "profileOtherCondition" as const,
    icon: "➕",
  },
] as const;

const GENDER_OPTIONS = [
  {
    value: "male" as const,
    translationKey: "profileMale" as const,
    Icon: User,
  },
  {
    value: "female" as const,
    translationKey: "profileFemale" as const,
    Icon: UserRound,
  },
  {
    value: "other" as const,
    translationKey: "profileOther" as const,
    Icon: Users,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function RegistrationPage({
  onNavigate,
  onProfileSave,
}: RegistrationPageProps) {
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other" | "">("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    name?: string;
    age?: string;
    gender?: string;
    bloodGroup?: string;
  }>({});

  const toggleCondition = (conditionKey: string) => {
    setConditions((prev) =>
      prev.includes(conditionKey)
        ? prev.filter((c) => c !== conditionKey)
        : [...prev, conditionKey],
    );
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};
    if (!email.trim() || !email.includes("@"))
      newErrors.email = "Enter a valid email address";
    if (!password || password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!name.trim()) newErrors.name = "Name is required";
    const ageNum = Number.parseInt(age, 10);
    if (!age || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120)
      newErrors.age = "Enter a valid age (1–120)";
    if (!gender) newErrors.gender = "Please select a gender";
    if (!bloodGroup) newErrors.bloodGroup = "Please select a blood group";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const profile: UserProfile = {
      name: name.trim(),
      age: Number.parseInt(age, 10),
      gender: gender as "male" | "female" | "other",
      bloodGroup,
      conditions,
      email: email.trim(),
      password,
    };
    try {
      localStorage.setItem("arogya_profile", JSON.stringify(profile));
      sessionStorage.setItem("arogya_session", "true");
    } catch {
      /* ignore */
    }
    onProfileSave(profile);
    onNavigate("dashboard");
  };

  const fieldBorderColor = (err?: string) =>
    err ? "oklch(0.55 0.23 27)" : "oklch(0.88 0.04 175)";

  return (
    <div
      data-ocid="registration.page"
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background:
          "linear-gradient(165deg, oklch(0.95 0.05 175) 0%, oklch(0.99 0.01 195) 50%, oklch(0.97 0.03 155) 100%)",
      }}
    >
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

      <main className="relative z-10 flex-1 px-4 pb-10 max-w-lg mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 pt-2"
        >
          <h1
            className="text-3xl font-bold font-display mb-1"
            style={{ color: "oklch(0.28 0.1 175)" }}
          >
            {t("profileTitle")}
          </h1>
          <p className="text-base" style={{ color: "oklch(0.45 0.08 175)" }}>
            {t("profileSubtitle")}
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-5"
          noValidate
        >
          {/* Email */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.email) }}
            >
              <label
                htmlFor="reg-email"
                className="block text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                ✉️ {t("loginEmail")}
              </label>
              <input
                id="reg-email"
                data-ocid="registration.email.input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email)
                    setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="your@email.com"
                autoComplete="email"
                className="w-full rounded-xl border-2 bg-transparent px-4 py-3 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
                style={{
                  borderColor: fieldBorderColor(errors.email),
                  color: "oklch(0.2 0.06 175)",
                  minHeight: "52px",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = fieldBorderColor(
                    errors.email,
                  );
                }}
              />
              {errors.email && (
                <p
                  data-ocid="registration.email.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.email}
                </p>
              )}
            </div>
          </motion.div>

          {/* Password */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.password) }}
            >
              <label
                htmlFor="reg-password"
                className="block text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                🔒 {t("loginPassword")}
              </label>
              <input
                id="reg-password"
                data-ocid="registration.password.input"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password)
                    setErrors((p) => ({ ...p, password: undefined }));
                }}
                placeholder="Min 6 characters"
                autoComplete="new-password"
                className="w-full rounded-xl border-2 bg-transparent px-4 py-3 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
                style={{
                  borderColor: fieldBorderColor(errors.password),
                  color: "oklch(0.2 0.06 175)",
                  minHeight: "52px",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = fieldBorderColor(
                    errors.password,
                  );
                }}
              />
              {errors.password && (
                <p
                  data-ocid="registration.password.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.password}
                </p>
              )}
            </div>
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.name) }}
            >
              <label
                htmlFor="reg-name"
                className="block text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                👤 {t("profileName")}
              </label>
              <input
                id="reg-name"
                data-ocid="registration.name.input"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name)
                    setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Your full name"
                autoComplete="name"
                className="w-full rounded-xl border-2 bg-transparent px-4 py-3 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
                style={{
                  borderColor: fieldBorderColor(errors.name),
                  color: "oklch(0.2 0.06 175)",
                  minHeight: "52px",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = fieldBorderColor(
                    errors.name,
                  );
                }}
              />
              {errors.name && (
                <p
                  data-ocid="registration.name.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.name}
                </p>
              )}
            </div>
          </motion.div>

          {/* Age */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.age) }}
            >
              <label
                htmlFor="reg-age"
                className="block text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                🎂 {t("profileAge")}
              </label>
              <input
                id="reg-age"
                data-ocid="registration.age.input"
                type="number"
                value={age}
                onChange={(e) => {
                  setAge(e.target.value);
                  if (errors.age) setErrors((p) => ({ ...p, age: undefined }));
                }}
                placeholder="e.g. 35"
                min={1}
                max={120}
                autoComplete="bday-year"
                className="w-full rounded-xl border-2 bg-transparent px-4 py-3 text-base font-medium outline-none transition-all placeholder:text-muted-foreground"
                style={{
                  borderColor: fieldBorderColor(errors.age),
                  color: "oklch(0.2 0.06 175)",
                  minHeight: "52px",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = fieldBorderColor(
                    errors.age,
                  );
                }}
              />
              {errors.age && (
                <p
                  data-ocid="registration.age.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.age}
                </p>
              )}
            </div>
          </motion.div>

          {/* Gender */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.gender) }}
            >
              <p
                className="text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                ⚥ {t("profileGender")}
              </p>
              <fieldset className="grid grid-cols-3 gap-3 border-0 p-0 m-0">
                <legend className="sr-only">{t("profileGender")}</legend>
                {GENDER_OPTIONS.map(({ value, translationKey, Icon }) => {
                  const isSelected = gender === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      data-ocid={`registration.gender_${value}.toggle`}
                      onClick={() => {
                        setGender(value);
                        if (errors.gender)
                          setErrors((p) => ({ ...p, gender: undefined }));
                      }}
                      aria-pressed={isSelected}
                      className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 transition-all"
                      style={{
                        minHeight: "84px",
                        background: isSelected
                          ? "oklch(0.52 0.14 175)"
                          : "oklch(0.98 0.02 175)",
                        borderColor: isSelected
                          ? "oklch(0.45 0.16 175)"
                          : "oklch(0.88 0.04 175)",
                        color: isSelected ? "white" : "oklch(0.38 0.08 175)",
                        boxShadow: isSelected
                          ? "0 2px 8px oklch(0.52 0.14 175 / 0.3)"
                          : "none",
                      }}
                    >
                      <Icon size={22} />
                      <span className="text-sm font-semibold">
                        {t(translationKey)}
                      </span>
                    </button>
                  );
                })}
              </fieldset>
              {errors.gender && (
                <p
                  data-ocid="registration.gender.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.gender}
                </p>
              )}
            </div>
          </motion.div>

          {/* Blood Group */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: fieldBorderColor(errors.bloodGroup) }}
            >
              <p
                className="text-base font-bold mb-3"
                style={{ color: "oklch(0.28 0.1 175)" }}
              >
                🩸 {t("bloodGroup")}
              </p>
              <Select
                value={bloodGroup}
                onValueChange={(val) => {
                  setBloodGroup(val);
                  if (errors.bloodGroup)
                    setErrors((p) => ({ ...p, bloodGroup: undefined }));
                }}
              >
                <SelectTrigger
                  data-ocid="registration.bloodgroup.select"
                  className="w-full h-14 text-base border-2 rounded-xl"
                  style={{ borderColor: fieldBorderColor(errors.bloodGroup) }}
                >
                  <SelectValue placeholder={t("bloodGroupSelect")} />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((bg) => (
                    <SelectItem key={bg} value={bg} className="text-base">
                      <span
                        className="font-bold"
                        style={{ color: "oklch(0.45 0.22 27)" }}
                      >
                        {bg}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.bloodGroup && (
                <p
                  data-ocid="registration.bloodgroup.error_state"
                  className="mt-2 text-sm flex items-center gap-1"
                  style={{ color: "oklch(0.55 0.23 27)" }}
                >
                  <AlertCircle size={14} />
                  {errors.bloodGroup}
                </p>
              )}
            </div>
          </motion.div>

          {/* Conditions */}
          <motion.div variants={itemVariants}>
            <div
              className="bg-white rounded-2xl p-5 shadow-sm border"
              style={{ borderColor: "oklch(0.88 0.04 175)" }}
            >
              <div className="mb-3">
                <p
                  className="text-base font-bold"
                  style={{ color: "oklch(0.28 0.1 175)" }}
                >
                  🏥 {t("profileConditions")}
                </p>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: "oklch(0.52 0.06 175)" }}
                >
                  {t("profileConditionsHint")}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CONDITIONS_CONFIG.map(({ key, translationKey, icon }, idx) => {
                  const isSelected = conditions.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      data-ocid={`registration.condition.toggle.${idx + 1}`}
                      onClick={() => toggleCondition(key)}
                      aria-pressed={isSelected}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full border-2 text-sm font-semibold transition-all"
                      style={{
                        minHeight: "44px",
                        background: isSelected
                          ? "oklch(0.52 0.14 175)"
                          : "oklch(0.97 0.02 175)",
                        borderColor: isSelected
                          ? "oklch(0.45 0.16 175)"
                          : "oklch(0.85 0.04 175)",
                        color: isSelected ? "white" : "oklch(0.38 0.08 175)",
                        boxShadow: isSelected
                          ? "0 1px 6px oklch(0.52 0.14 175 / 0.25)"
                          : "none",
                      }}
                    >
                      <span className="text-base leading-none">{icon}</span>
                      {t(translationKey)}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Submit */}
          <motion.div variants={itemVariants} className="pt-2 pb-2">
            <button
              type="submit"
              data-ocid="registration.submit_button"
              className="w-full py-5 px-6 rounded-2xl text-lg font-bold font-display transition-all flex items-center justify-center gap-2 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
                color: "oklch(0.99 0 0)",
                minHeight: "60px",
                boxShadow: "0 4px 20px oklch(0.52 0.14 175 / 0.35)",
              }}
            >
              {t("profileSubmit")} →
            </button>
          </motion.div>

          {/* Login link */}
          <motion.div variants={itemVariants} className="text-center pb-6">
            <button
              type="button"
              data-ocid="registration.login.link"
              onClick={() => onNavigate("login")}
              className="text-base font-medium transition-colors"
              style={{ color: "oklch(0.45 0.14 175)" }}
            >
              Already have an account?{" "}
              <span
                className="font-bold underline"
                style={{ color: "oklch(0.38 0.14 175)" }}
              >
                Sign In
              </span>
            </button>
          </motion.div>
        </motion.form>
      </main>
    </div>
  );
}
