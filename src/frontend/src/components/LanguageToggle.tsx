import { useLanguage } from "../contexts/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <fieldset className="flex gap-2 border-0 p-0 m-0">
      <legend className="sr-only">Language selection</legend>
      <button
        type="button"
        data-ocid="home.link"
        onClick={() => setLanguage("en")}
        className={`touch-target px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
          language === "en"
            ? "bg-primary text-primary-foreground border-primary shadow-sm"
            : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
        }`}
        aria-pressed={language === "en"}
      >
        English
      </button>
      <button
        type="button"
        data-ocid="home.link"
        onClick={() => setLanguage("te")}
        className={`touch-target px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
          language === "te"
            ? "bg-primary text-primary-foreground border-primary shadow-sm"
            : "bg-card text-foreground border-border hover:border-primary hover:text-primary"
        }`}
        aria-pressed={language === "te"}
      >
        తెలుగు
      </button>
    </fieldset>
  );
}
