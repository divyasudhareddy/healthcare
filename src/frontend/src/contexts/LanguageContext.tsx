import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import type { Language } from "../types";

// ── Full Translation Dictionary ──
export const translations = {
  en: {
    appName: "HealthCare",
    appTagline: "Your Health, Our Priority",
    appDescription:
      "Early risk detection for rural communities. Fast, accessible, and reliable.",

    // Navigation
    home: "Home",
    history: "History",
    help: "Help",
    dashboard: "Dashboard",
    hospitals: "Hospitals",
    photoUpload: "Photo",

    // Home page
    welcomeHeading: "Welcome",
    welcomeSubheading: "How are you feeling today?",
    startAssessment: "Start Assessment",
    voicePrompt: "Tell us how you feel",

    // Symptom entry
    symptomEntry: "Enter Symptoms",
    typeTab: "Type",
    voiceTab: "Voice",
    textPlaceholder: "Describe your symptoms e.g. I have fever and cough",
    analyzeButton: "Analyze Symptoms",
    quickSymptoms: "Quick Select Symptoms",
    voiceTap: "Tap to start recording",
    voiceRecording: "Recording...",
    voiceProcessing: "Processing...",
    voiceTranscript: "Transcript:",
    voiceNoSupport:
      "Voice input is not supported in your browser. Please use text input.",
    voiceRecord: "Record",

    // Confirmation
    confirmTitle: "Confirm Your Symptoms",
    weUnderstood: "We understood:",
    noSymptoms: "No symptoms detected. Please go back and try again.",
    addMore: "Add more symptom...",
    editButton: "Edit",
    continueButton: "Continue",
    removeSymptom: "Remove",

    // Results
    resultsTitle: "Risk Assessment",
    riskScore: "Risk Score",
    riskLevel: "Risk Level",
    whyPrediction: "Why this prediction?",
    symptomBreakdown: "Symptom Breakdown",
    saveAssessment: "Save Assessment",
    newAssessment: "New Assessment",
    savedSuccess: "Assessment saved to history!",
    alreadySaved: "Already saved.",

    // Risk levels
    Low: "Low",
    Moderate: "Moderate",
    High: "High",
    Critical: "Critical",

    // Recommendations
    recLowTitle: "Self-Care Tips",
    recModerateTitle: "Teleconsultation Recommended",
    recHighTitle: "Hospital Visit Required",
    recCriticalTitle: "EMERGENCY — Call Ambulance",
    callAmbulance: "Call 108 — Ambulance",
    callHelpline: "Call 104 — Health Helpline",

    // History
    historyTitle: "Assessment History",
    noHistory: "No assessments yet. Start your first assessment.",
    clearHistory: "Clear History",
    clearHistoryConfirm: "Are you sure you want to delete all history?",
    confirmDelete: "Yes, Delete",
    cancelDelete: "Cancel",
    assessmentOn: "Assessment on",
    symptoms: "Symptoms:",
    score: "Score:",

    // Help
    helpTitle: "Help & About",
    disclaimer: "Disclaimer",
    disclaimerText:
      "This is NOT a medical diagnosis. Always consult a qualified healthcare professional for medical advice. This tool provides general guidance only.",
    howItWorks: "How It Works",
    helplines: "Emergency Helplines",
    about: "About This System",
    aboutText:
      "HealthCare is an AI-powered early risk detection system designed for rural communities. It uses symptom analysis to provide preliminary health guidance and triage recommendations.",
    step1: "Enter your symptoms (text or voice)",
    step2: "Our AI analyzes your symptom combination",
    step3: "Receive a risk score from 0-100",
    step4: "Get personalized health guidance",
    nationalHealth: "National Health Helpline",
    emergencyAmbulance: "Emergency Ambulance",
    womenHelpline: "Women Helpline",
    childHelpline: "Child Helpline",
    back: "Back",

    // Nearby Hospitals
    nearbyHospitals: "Nearby Hospitals",
    findHospitals: "Find Nearby Hospitals",
    locating: "Locating...",
    locationDenied: "Location access denied. Enable GPS and try again.",
    openMaps: "Open in Google Maps",
    getDirections: "Get Directions",
    callForDirections: "Call 104 for guidance",

    // Registration / Profile
    profileTitle: "Create Your Profile",
    profileSubtitle: "This helps us give you better health guidance",
    profileName: "Full Name",
    profileAge: "Age",
    profileGender: "Gender",
    profileMale: "Male",
    profileFemale: "Female",
    profileOther: "Other",
    profileConditions: "Existing Conditions",
    profileConditionsHint: "Select all that apply",
    profileSubmit: "Continue to Assessment",
    profileDiabetes: "Diabetes",
    profileBP: "High Blood Pressure",
    profileHeart: "Heart Disease",
    profileAsthma: "Asthma",
    profileThyroid: "Thyroid Disorder",
    profileKidney: "Kidney Disease",
    profileArthritis: "Arthritis",
    profileOtherCondition: "Other",
    profileNone: "None",
    editProfile: "Edit Profile",

    // Blood Group
    bloodGroup: "Blood Group",
    bloodGroupSelect: "Select blood group",

    // Login
    loginTitle: "Welcome Back",
    loginSubtitle: "Sign in to your HealthCare account",
    loginEmail: "Email Address",
    loginPassword: "Password",
    loginButton: "Sign In",
    loginRegisterLink: "New user? Register",

    // Dashboard
    dashboardWelcome: "Good Health",
    dashboardLastAssessment: "Last Assessment",
    dashboardNoAssessment: "No assessments yet",
    dashboardQuickActions: "Quick Actions",

    // Hospitals
    hospitalsTitle: "Nearby Hospitals",
    hospitalsSearch: "Search hospitals or specialists...",

    // Photo Upload
    photoUploadTitle: "Skin Photo Upload",
    photoUploadSubtitle: "Upload photos",
    photoUploadDisclaimer:
      "Upload photos of skin rashes, allergies, or swelling for doctor reference. This is not a diagnostic tool.",
    photoUploadButton: "Upload Photos",
    photoUploadEmpty: "No photos uploaded yet",
    photoDescription: "Add description...",
    logout: "Logout",
  },

  te: {
    appName: "HealthCare",
    appTagline: "మీ ఆరోగ్యం, మా ప్రాధాన్యత",
    appDescription:
      "గ్రామీణ సమాజాలకు ముందస్తు ప్రమాద గుర్తింపు. వేగంగా, అందుబాటులో, విశ్వసనీయంగా.",

    // Navigation
    home: "హోమ్",
    history: "చరిత్ర",
    help: "సహాయం",
    dashboard: "డాష్‌బోర్డ్",
    hospitals: "ఆసుపత్రులు",
    photoUpload: "ఫోటో",

    // Home page
    welcomeHeading: "మీకు స్వాగతం",
    welcomeSubheading: "ఈరోజు మీకు ఎలా అనిపిస్తుందో?",
    startAssessment: "మూల్యాంకనం ప్రారంభించండి",
    voicePrompt: "మీకు ఎలా అనిపిస్తుందో చెప్పండి",

    // Symptom entry
    symptomEntry: "లక్షణాలు నమోదు చేయండి",
    typeTab: "టైప్",
    voiceTab: "వాయిస్",
    textPlaceholder: "మీ లక్షణాలు వివరించండి, ఉదా: నాకు జ్వరం మరియు దగ్గు వచ్చింది",
    analyzeButton: "లక్షణాలు విశ్లేషించండి",
    quickSymptoms: "లక్షణాలు త్వరగా ఎంచుకోండి",
    voiceTap: "రికార్డింగ్ ప్రారంభించడానికి నొక్కండి",
    voiceRecording: "రికార్డింగ్ అవుతోంది...",
    voiceProcessing: "ప్రాసెస్ అవుతోంది...",
    voiceTranscript: "విన్నది:",
    voiceNoSupport: "మీ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ పని చేయదు. దయచేసి టెక్స్ట్ ఇన్‌పుట్ ఉపయోగించండి.",
    voiceRecord: "రికార్డ్ చేయండి",

    // Confirmation
    confirmTitle: "మీ లక్షణాలు నిర్ధారించండి",
    weUnderstood: "మేము అర్థం చేసుకున్నాం:",
    noSymptoms: "లక్షణాలు గుర్తించబడలేదు. దయచేసి వెనక్కి వెళ్లి మళ్ళీ ప్రయత్నించండి.",
    addMore: "మరింత లక్షణం చేర్చండి...",
    editButton: "సవరించు",
    continueButton: "కొనసాగించు",
    removeSymptom: "తొలగించు",

    // Results
    resultsTitle: "ప్రమాద అంచనా",
    riskScore: "ప్రమాద స్కోర్",
    riskLevel: "ప్రమాద స్థాయి",
    whyPrediction: "ఈ అంచనా ఎందుకు?",
    symptomBreakdown: "లక్షణాల వివరణ",
    saveAssessment: "అంచనా సేవ్ చేయండి",
    newAssessment: "కొత్త మూల్యాంకనం",
    savedSuccess: "అంచనా చరిత్రలో సేవ్ చేయబడింది!",
    alreadySaved: "ఇప్పటికే సేవ్ చేయబడింది.",

    // Risk levels
    Low: "తక్కువ",
    Moderate: "మధ్యస్థం",
    High: "అధికం",
    Critical: "విపత్కర",

    // Recommendations
    recLowTitle: "స్వయం సంరక్షణ చిట్కాలు",
    recModerateTitle: "టెలీ-కన్సల్టేషన్ సూచించబడింది",
    recHighTitle: "ఆసుపత్రి సందర్శన అవసరం",
    recCriticalTitle: "అత్యవసరం — అంబులెన్స్ పిలవండి",
    callAmbulance: "108 కు కాల్ చేయండి — అంబులెన్స్",
    callHelpline: "104 కు కాల్ చేయండి — ఆరోగ్య హెల్ప్‌లైన్",

    // History
    historyTitle: "మూల్యాంకన చరిత్ర",
    noHistory: "ఇంకా మూల్యాంకనాలు లేవు. మీ మొదటి మూల్యాంకనం ప్రారంభించండి.",
    clearHistory: "చరిత్ర తొలగించండి",
    clearHistoryConfirm: "మీరు నిజంగా అన్ని చరిత్ర తొలగించాలనుకుంటున్నారా?",
    confirmDelete: "అవును, తొలగించు",
    cancelDelete: "రద్దు చేయి",
    assessmentOn: "తేదీ:",
    symptoms: "లక్షణాలు:",
    score: "స్కోర్:",

    // Help
    helpTitle: "సహాయం & గురించి",
    disclaimer: "నిరాకరణ",
    disclaimerText:
      "ఇది వైద్య నిర్ధారణ కాదు. వైద్య సలహా కోసం ఎల్లప్పుడూ అర్హత కలిగిన ఆరోగ్య నిపుణుని సంప్రదించండి. ఈ సాధనం సాధారణ మార్గదర్శకత్వాన్ని మాత్రమే అందిస్తుంది.",
    howItWorks: "ఇది ఎలా పని చేస్తుంది",
    helplines: "అత్యవసర సహాయ నంబర్లు",
    about: "ఈ వ్యవస్థ గురించి",
    aboutText:
      "HealthCare అనేది గ్రామీణ సమాజాల కోసం రూపొందించిన AI-ఆధారిత ముందస్తు ప్రమాద గుర్తింపు వ్యవస్థ.",
    step1: "మీ లక్షణాలు నమోదు చేయండి (టెక్స్ట్ లేదా వాయిస్)",
    step2: "మా AI మీ లక్షణాల కలయికను విశ్లేషిస్తుంది",
    step3: "0-100 నుండి ప్రమాద స్కోర్ పొందండి",
    step4: "వ్యక్తిగతీకరించిన ఆరోగ్య మార్గదర్శకత్వం పొందండి",
    nationalHealth: "జాతీయ ఆరోగ్య హెల్ప్‌లైన్",
    emergencyAmbulance: "అత్యవసర అంబులెన్స్",
    womenHelpline: "మహిళా హెల్ప్‌లైన్",
    childHelpline: "బాలల హెల్ప్‌లైన్",
    back: "వెనక్కి",

    // Nearby Hospitals
    nearbyHospitals: "సమీప ఆసుపత్రులు",
    findHospitals: "సమీప ఆసుపత్రులు కనుగొనండి",
    locating: "స్థానం గుర్తిస్తోంది...",
    locationDenied: "స్థాన అనుమతి నిరాకరించబడింది. GPS ప్రారంభించి మళ్ళీ ప్రయత్నించండి.",
    openMaps: "Google Maps లో తెరవండి",
    getDirections: "దిశలు పొందండి",
    callForDirections: "మార్గదర్శకత్వం కోసం 104 కు కాల్ చేయండి",

    // Registration / Profile
    profileTitle: "మీ ప్రొఫైల్ రూపొందించండి",
    profileSubtitle: "మీకు మెరుగైన ఆరోగ్య మార్గదర్శకత్వం ఇవ్వడానికి ఇది సహాయపడుతుంది",
    profileName: "పూర్తి పేరు",
    profileAge: "వయసు",
    profileGender: "లింగం",
    profileMale: "పురుషుడు",
    profileFemale: "స్త్రీ",
    profileOther: "ఇతర",
    profileConditions: "ప్రస్తుత వ్యాధులు",
    profileConditionsHint: "వర్తించే వాటన్నింటినీ ఎంచుకోండి",
    profileSubmit: "మూల్యాంకనం కొనసాగించండి",
    profileDiabetes: "మధుమేహం",
    profileBP: "అధిక రక్తపోటు",
    profileHeart: "హృదయ వ్యాధి",
    profileAsthma: "ఆస్తమా",
    profileThyroid: "థైరాయిడ్ రుగ్మత",
    profileKidney: "మూత్రపిండ వ్యాధి",
    profileArthritis: "కీళ్ల వ్యాధి",
    profileOtherCondition: "ఇతర",
    profileNone: "ఏదీ లేదు",
    editProfile: "ప్రొఫైల్ సవరించు",

    // Blood Group
    bloodGroup: "రక్త సమూహం",
    bloodGroupSelect: "రక్త సమూహం ఎంచుకోండి",

    // Login
    loginTitle: "స్వాగతం",
    loginSubtitle: "మీ HealthCare ఖాతాకు లాగిన్ చేయండి",
    loginEmail: "ఇమెయిల్ చిరునామా",
    loginPassword: "పాస్‌వర్డ్",
    loginButton: "లాగిన్ చేయండి",
    loginRegisterLink: "కొత్త వినియోగదారుడా? నమోదు చేసుకోండి",

    // Dashboard
    dashboardWelcome: "సుస్వాగతం",
    dashboardLastAssessment: "చివరి మూల్యాంకనం",
    dashboardNoAssessment: "ఇంకా మూల్యాంకనాలు లేవు",
    dashboardQuickActions: "త్వరిత చర్యలు",

    // Hospitals
    hospitalsTitle: "సమీప ఆసుపత్రులు",
    hospitalsSearch: "ఆసుపత్రులు లేదా నిపుణులు వెతకండి...",

    // Photo Upload
    photoUploadTitle: "చర్మ ఫోటో అప్‌లోడ్",
    photoUploadSubtitle: "ఫోటోలు అప్‌లోడ్ చేయండి",
    photoUploadDisclaimer:
      "చర్మ దద్దుర్లు, అలర్జీలు లేదా వాపు యొక్క ఫోటోలు అప్‌లోడ్ చేయండి. ఇది రోగనిర్ధారణ సాధనం కాదు.",
    photoUploadButton: "ఫోటోలు అప్‌లోడ్ చేయండి",
    photoUploadEmpty: "ఇంకా ఫోటోలు అప్‌లోడ్ చేయబడలేదు",
    photoDescription: "వివరణ జోడించండి...",
    logout: "లాగ్ అవుట్",
  },
};

export type TranslationKey = keyof typeof translations.en;

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const LANG_KEY = "arogya_language";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      return stored === "te" ? "te" : "en";
    } catch {
      return "en";
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore
    }
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] ?? translations.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
