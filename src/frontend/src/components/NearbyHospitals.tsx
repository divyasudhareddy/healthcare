import { ExternalLink, Loader2, MapPin, Navigation, Phone } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { TranslationKey } from "../contexts/LanguageContext";
import { useLanguage } from "../contexts/LanguageContext";
import type { Language, RiskLevel } from "../types";

interface RiskStyle {
  bg: string;
  border: string;
  text: string;
  accent: string;
}

interface NearbyHospitalsProps {
  style: RiskStyle;
  language: Language;
  riskLevel?: RiskLevel;
}

type LocationState = "idle" | "locating" | "success" | "error";

interface Coords {
  lat: number;
  lng: number;
}

const SPECIALIST_RECS: Record<RiskLevel, string[]> = {
  Critical: ["Cardiologist", "Emergency Medicine"],
  High: ["General Physician", "Pulmonologist"],
  Moderate: ["General Physician", "Internist"],
  Low: ["General Physician"],
};

const SPECIALIST_COLORS: Record<string, { bg: string; text: string }> = {
  Cardiologist: { bg: "oklch(0.95 0.06 27)", text: "oklch(0.45 0.2 27)" },
  "Emergency Medicine": {
    bg: "oklch(0.94 0.05 45)",
    text: "oklch(0.38 0.18 45)",
  },
  "General Physician": {
    bg: "oklch(0.94 0.04 175)",
    text: "oklch(0.38 0.14 175)",
  },
  Pulmonologist: { bg: "oklch(0.94 0.05 155)", text: "oklch(0.38 0.14 155)" },
  Internist: { bg: "oklch(0.93 0.05 245)", text: "oklch(0.4 0.14 245)" },
};

export function NearbyHospitals({ style, riskLevel }: NearbyHospitalsProps) {
  const { t } = useLanguage();
  const [locationState, setLocationState] = useState<LocationState>("idle");
  const [coords, setCoords] = useState<Coords | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleFindHospitals = () => {
    if (!navigator.geolocation) {
      setErrorMsg(t("locationDenied" as TranslationKey));
      setLocationState("error");
      return;
    }

    setLocationState("locating");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationState("success");
      },
      (err) => {
        console.warn("Geolocation error:", err);
        setErrorMsg(t("locationDenied" as TranslationKey));
        setLocationState("error");
      },
      { timeout: 12000, maximumAge: 60000 },
    );
  };

  const mapsSearchUrl = coords
    ? `https://www.google.com/maps/search/hospitals+near+me/@${coords.lat},${coords.lng},13z`
    : "https://www.google.com/maps/search/hospitals+near+me";

  const directionsUrl = coords
    ? `https://www.google.com/maps/dir/?api=1&destination=hospital&origin=${coords.lat},${coords.lng}`
    : null;

  const specialists = riskLevel ? SPECIALIST_RECS[riskLevel] : [];

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: style.border, background: "white" }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b"
        style={{ borderColor: style.border, background: style.bg }}
      >
        <MapPin size={16} style={{ color: style.accent }} />
        <span
          className="text-sm font-bold tracking-wide"
          style={{ color: style.text }}
        >
          📍 {t("nearbyHospitals" as TranslationKey)}
        </span>
      </div>

      {/* Body */}
      <div className="px-4 py-4">
        <AnimatePresence mode="wait">
          {locationState === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                data-ocid="results.find_hospitals_button"
                onClick={handleFindHospitals}
                aria-label={t("findHospitals" as TranslationKey)}
                className="flex items-center justify-center gap-3 w-full rounded-xl font-bold text-sm transition-all active:scale-95 hover:opacity-90"
                style={{
                  background: style.accent,
                  color: "white",
                  minHeight: "52px",
                  padding: "14px 20px",
                }}
              >
                <MapPin size={18} />
                {t("findHospitals" as TranslationKey)}
              </button>
            </motion.div>
          )}

          {locationState === "locating" && (
            <motion.div
              key="locating"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center gap-3 py-3"
            >
              <Loader2
                size={20}
                className="animate-spin"
                style={{ color: style.accent }}
              />
              <span
                className="text-sm font-semibold"
                style={{ color: style.text }}
              >
                {t("locating" as TranslationKey)}
              </span>
            </motion.div>
          )}

          {locationState === "success" && coords && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-3"
            >
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="results.open_maps_button"
                aria-label={t("openMaps" as TranslationKey)}
                className="flex items-center justify-center gap-3 w-full rounded-xl font-bold text-sm transition-all active:scale-95 hover:opacity-90"
                style={{
                  background: style.accent,
                  color: "white",
                  minHeight: "52px",
                  padding: "14px 20px",
                }}
              >
                <ExternalLink size={18} />
                {t("openMaps" as TranslationKey)}
              </a>
              {directionsUrl && (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="results.get_directions_button"
                  aria-label={t("getDirections" as TranslationKey)}
                  className="flex items-center justify-center gap-3 w-full rounded-xl font-bold text-sm border-2 transition-all active:scale-95 hover:opacity-80"
                  style={{
                    borderColor: style.accent,
                    color: style.accent,
                    background: "transparent",
                    minHeight: "52px",
                    padding: "14px 20px",
                  }}
                >
                  <Navigation size={18} />
                  {t("getDirections" as TranslationKey)}
                </a>
              )}
            </motion.div>
          )}

          {locationState === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              data-ocid="results.location_denied.error_state"
              className="flex flex-col gap-3"
            >
              <p
                className="text-sm font-semibold text-center"
                style={{ color: style.text }}
              >
                {errorMsg || t("locationDenied" as TranslationKey)}
              </p>
              <a
                href="https://www.google.com/maps/search/hospitals+near+me"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl font-bold text-sm border-2 transition-all active:scale-95 hover:opacity-80"
                style={{
                  borderColor: style.accent,
                  color: style.accent,
                  background: "transparent",
                  minHeight: "52px",
                  padding: "14px 20px",
                }}
              >
                <ExternalLink size={16} />
                {t("openMaps" as TranslationKey)}
              </a>
              <a
                href="tel:104"
                className="flex items-center justify-center gap-2 w-full rounded-xl font-bold text-sm transition-all active:scale-95 hover:opacity-90"
                style={{
                  background: style.accent,
                  color: "white",
                  minHeight: "52px",
                  padding: "14px 20px",
                }}
              >
                <Phone size={16} />
                {t("callForDirections" as TranslationKey)}
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Recommended Specialists */}
        {specialists.length > 0 && (
          <div
            className="mt-4 pt-4 border-t"
            style={{ borderColor: style.border }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-wide mb-2"
              style={{ color: style.text }}
            >
              Recommended Specialists
            </p>
            <div className="flex flex-wrap gap-2">
              {specialists.map((spec) => {
                const sc = SPECIALIST_COLORS[spec] ?? {
                  bg: "oklch(0.93 0.04 175)",
                  text: "oklch(0.38 0.1 175)",
                };
                return (
                  <span
                    key={spec}
                    className="text-xs font-bold px-3 py-1.5 rounded-full"
                    style={{ background: sc.bg, color: sc.text }}
                  >
                    👨‍⚕️ {spec}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
