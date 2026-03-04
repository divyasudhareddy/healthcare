import { MapPin, Phone, Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const HOSPITALS = [
  {
    name: "Apollo Hospitals",
    address: "Jubilee Hills, Hyderabad",
    phone: "040-23607777",
    specialties: ["Cardiology", "Neurology", "Oncology"],
  },
  {
    name: "KIMS Hospital",
    address: "Minister Road, Secunderabad",
    phone: "040-44885000",
    specialties: ["Orthopedics", "General Medicine", "Pulmonology"],
  },
  {
    name: "Yashoda Hospitals",
    address: "Somajiguda, Hyderabad",
    phone: "040-45674567",
    specialties: ["Gastroenterology", "Dermatology", "Endocrinology"],
  },
  {
    name: "Care Hospitals",
    address: "Banjara Hills, Hyderabad",
    phone: "040-30418000",
    specialties: ["Cardiology", "Emergency Medicine", "Nephrology"],
  },
  {
    name: "Sunshine Hospitals",
    address: "PG Road, Secunderabad",
    phone: "040-44550000",
    specialties: ["Orthopedics", "Spine Surgery", "Sports Medicine"],
  },
  {
    name: "Rainbow Children's Hospital",
    address: "Banjara Hills, Hyderabad",
    phone: "040-44558888",
    specialties: ["Pediatrics", "Neonatology", "Pediatric Surgery"],
  },
  {
    name: "Basavatarakam Cancer Hospital",
    address: "Banjara Hills, Hyderabad",
    phone: "040-23551235",
    specialties: ["Oncology", "Radiation Therapy", "Surgical Oncology"],
  },
  {
    name: "Fernandez Hospital",
    address: "Bogulkunta, Hyderabad",
    phone: "040-40271010",
    specialties: ["Obstetrics", "Gynecology", "Fertility"],
  },
];

const SPECIALTY_COLORS: Record<string, { bg: string; text: string }> = {
  Cardiology: { bg: "oklch(0.95 0.06 27)", text: "oklch(0.45 0.2 27)" },
  Neurology: { bg: "oklch(0.93 0.06 290)", text: "oklch(0.4 0.18 290)" },
  Oncology: { bg: "oklch(0.93 0.05 45)", text: "oklch(0.38 0.18 45)" },
  Orthopedics: { bg: "oklch(0.93 0.06 175)", text: "oklch(0.38 0.14 175)" },
  "General Medicine": {
    bg: "oklch(0.94 0.04 200)",
    text: "oklch(0.38 0.1 200)",
  },
  Pulmonology: { bg: "oklch(0.94 0.05 155)", text: "oklch(0.38 0.14 155)" },
  Gastroenterology: { bg: "oklch(0.94 0.05 75)", text: "oklch(0.4 0.16 75)" },
  Dermatology: { bg: "oklch(0.94 0.06 330)", text: "oklch(0.42 0.18 330)" },
  Endocrinology: { bg: "oklch(0.94 0.05 60)", text: "oklch(0.4 0.16 60)" },
  "Emergency Medicine": {
    bg: "oklch(0.95 0.08 27)",
    text: "oklch(0.42 0.22 27)",
  },
  Nephrology: { bg: "oklch(0.93 0.05 245)", text: "oklch(0.4 0.16 245)" },
  "Spine Surgery": { bg: "oklch(0.93 0.04 175)", text: "oklch(0.38 0.12 175)" },
  "Sports Medicine": {
    bg: "oklch(0.94 0.06 130)",
    text: "oklch(0.38 0.16 130)",
  },
  Pediatrics: { bg: "oklch(0.94 0.06 75)", text: "oklch(0.38 0.16 75)" },
  Neonatology: { bg: "oklch(0.94 0.05 50)", text: "oklch(0.38 0.15 50)" },
  "Pediatric Surgery": {
    bg: "oklch(0.93 0.05 30)",
    text: "oklch(0.4 0.18 30)",
  },
  "Radiation Therapy": {
    bg: "oklch(0.93 0.05 45)",
    text: "oklch(0.38 0.16 45)",
  },
  "Surgical Oncology": {
    bg: "oklch(0.93 0.05 55)",
    text: "oklch(0.4 0.16 55)",
  },
  Obstetrics: { bg: "oklch(0.94 0.06 320)", text: "oklch(0.42 0.18 320)" },
  Gynecology: { bg: "oklch(0.94 0.06 310)", text: "oklch(0.42 0.18 310)" },
  Fertility: { bg: "oklch(0.94 0.05 300)", text: "oklch(0.42 0.16 300)" },
};

function getSpecialtyStyle(spec: string): { bg: string; text: string } {
  return (
    SPECIALTY_COLORS[spec] ?? {
      bg: "oklch(0.93 0.04 200)",
      text: "oklch(0.38 0.1 200)",
    }
  );
}

export function HospitalsPage() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return HOSPITALS;
    return HOSPITALS.filter(
      (h) =>
        h.name.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q) ||
        h.specialties.some((s) => s.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div
      data-ocid="hospitals.page"
      className="min-h-screen bg-background flex flex-col page-enter"
    >
      {/* Header */}
      <header className="px-4 py-4 bg-white border-b border-border sticky top-0 z-10 shadow-xs">
        <div className="max-w-lg mx-auto">
          <h1 className="text-xl font-bold font-display mb-3">
            {t("hospitalsTitle")}
          </h1>
          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              data-ocid="hospitals.search.input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("hospitalsSearch")}
              className="w-full pl-10 pr-4 py-3 rounded-xl border-2 text-base bg-background outline-none transition-all placeholder:text-muted-foreground"
              style={{
                borderColor: "oklch(0.88 0.04 175)",
                color: "oklch(0.2 0.06 175)",
                minHeight: "48px",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.52 0.14 175)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.88 0.04 175)";
              }}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-5 pb-28 max-w-lg mx-auto w-full">
        {filtered.length === 0 ? (
          <div
            data-ocid="hospitals.empty_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{ background: "oklch(0.93 0.04 175)" }}
            >
              <Search size={28} style={{ color: "oklch(0.52 0.14 175)" }} />
            </div>
            <p className="text-lg font-bold font-display mb-1">
              No hospitals found
            </p>
            <p className="text-base text-muted-foreground">
              Try a different search term
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground font-medium">
              {filtered.length} hospital{filtered.length !== 1 ? "s" : ""} found
            </p>
            {filtered.map((hospital, idx) => {
              const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(`${hospital.name} ${hospital.address}`)}`;
              const originalIdx =
                HOSPITALS.findIndex((h) => h.name === hospital.name) + 1;
              return (
                <motion.article
                  key={hospital.name}
                  data-ocid={`hospitals.item.${originalIdx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white rounded-2xl p-5 shadow-card border border-border hover:shadow-card-hover transition-shadow"
                >
                  {/* Name */}
                  <h2
                    className="text-lg font-bold font-display mb-2"
                    style={{ color: "oklch(0.22 0.08 175)" }}
                  >
                    🏥 {hospital.name}
                  </h2>

                  {/* Address */}
                  <div className="flex items-start gap-2 mb-2">
                    <MapPin
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: "oklch(0.52 0.14 175)" }}
                    />
                    <p
                      className="text-sm"
                      style={{ color: "oklch(0.45 0.06 175)" }}
                    >
                      {hospital.address}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-2 mb-3">
                    <Phone
                      size={16}
                      className="flex-shrink-0"
                      style={{ color: "oklch(0.52 0.14 175)" }}
                    />
                    <a
                      href={`tel:${hospital.phone}`}
                      className="text-sm font-semibold hover:underline"
                      style={{ color: "oklch(0.45 0.14 175)" }}
                    >
                      {hospital.phone}
                    </a>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {hospital.specialties.map((spec) => {
                      const style = getSpecialtyStyle(spec);
                      return (
                        <span
                          key={spec}
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: style.bg, color: style.text }}
                        >
                          {spec}
                        </span>
                      );
                    })}
                  </div>

                  {/* Get Directions */}
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`hospitals.directions.button.${originalIdx}`}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold border-2 transition-all hover:opacity-90 active:scale-98"
                    style={{
                      background: "oklch(0.52 0.14 175)",
                      borderColor: "oklch(0.52 0.14 175)",
                      color: "white",
                      minHeight: "48px",
                    }}
                  >
                    <MapPin size={16} />
                    {t("getDirections")}
                  </a>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
