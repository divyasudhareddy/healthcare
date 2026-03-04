import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { BottomNav } from "./components/BottomNav";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ConfirmationPage } from "./pages/ConfirmationPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HelpPage } from "./pages/HelpPage";
import { HistoryPage } from "./pages/HistoryPage";
import { HospitalsPage } from "./pages/HospitalsPage";
import { LoginPage } from "./pages/LoginPage";
import { PhotoUploadPage } from "./pages/PhotoUploadPage";
import { RegistrationPage } from "./pages/RegistrationPage";
import { ResultsPage } from "./pages/ResultsPage";
import { SymptomEntryPage } from "./pages/SymptomEntryPage";
import { predictRisk } from "./riskEngine";
import type { Page, RiskResult, UserProfile } from "./types";

function getInitialPage(): Page {
  try {
    const profile = localStorage.getItem("arogya_profile");
    if (!profile) return "registration";
    const session = sessionStorage.getItem("arogya_session");
    if (!session) return "login";
    return "dashboard";
  } catch {
    return "registration";
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(getInitialPage);
  const [pendingSymptoms, setPendingSymptoms] = useState<string[]>([]);
  const [confirmedSymptoms, setConfirmedSymptoms] = useState<string[]>([]);
  const [riskResult, setRiskResult] = useState<RiskResult | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Load saved profile on mount
  useEffect(() => {
    const raw = localStorage.getItem("arogya_profile");
    if (raw) {
      try {
        setUserProfile(JSON.parse(raw));
      } catch {
        // ignore
      }
    }
  }, []);

  const handleNavigate = (page: Page) => {
    if (page === "results" && confirmedSymptoms.length > 0) {
      setRiskResult(predictRisk(confirmedSymptoms));
    }
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const handleSymptomsReady = (symptoms: string[], _rawText: string) => {
    setPendingSymptoms(symptoms);
  };

  const handleUpdateSymptoms = (symptoms: string[]) => {
    setConfirmedSymptoms(symptoms);
    setRiskResult(predictRisk(symptoms));
  };

  const handleProfileSave = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  // Pages that hide bottom nav
  const showBottomNav = ![
    "symptom-entry",
    "confirmation",
    "results",
    "registration",
    "login",
  ].includes(currentPage);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background max-w-lg mx-auto relative">
        {currentPage === "registration" && (
          <RegistrationPage
            onNavigate={handleNavigate}
            onProfileSave={handleProfileSave}
          />
        )}

        {currentPage === "login" && <LoginPage onNavigate={handleNavigate} />}

        {currentPage === "dashboard" && (
          <DashboardPage onNavigate={handleNavigate} />
        )}

        {/* Keep old home page for back-compat — redirect to dashboard */}
        {currentPage === "home" && (
          <DashboardPage onNavigate={handleNavigate} />
        )}

        {currentPage === "symptom-entry" && (
          <SymptomEntryPage
            onNavigate={handleNavigate}
            onSymptomsReady={handleSymptomsReady}
          />
        )}

        {currentPage === "confirmation" && (
          <ConfirmationPage
            symptoms={pendingSymptoms}
            onNavigate={handleNavigate}
            onUpdateSymptoms={handleUpdateSymptoms}
          />
        )}

        {currentPage === "results" && riskResult && (
          <ResultsPage
            result={riskResult}
            symptoms={confirmedSymptoms}
            onNavigate={handleNavigate}
            userProfile={userProfile}
          />
        )}

        {currentPage === "history" && <HistoryPage />}

        {currentPage === "hospitals" && <HospitalsPage />}

        {currentPage === "photo-upload" && <PhotoUploadPage />}

        {currentPage === "help" && <HelpPage onNavigate={handleNavigate} />}

        {showBottomNav && (
          <BottomNav currentPage={currentPage} onNavigate={handleNavigate} />
        )}

        <Toaster position="top-center" richColors />
      </div>
    </LanguageProvider>
  );
}
