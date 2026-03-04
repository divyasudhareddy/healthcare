import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Mic, MicOff, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { extractSymptomsFromText } from "../riskEngine";
import type { Page } from "../types";

declare global {
  interface Window {
    webkitSpeechRecognition: SpeechRecognitionStatic;
    SpeechRecognition: SpeechRecognitionStatic;
  }
}

interface SpeechRecognitionStatic {
  // eslint-disable-next-line @typescript-eslint/no-misused-new
  new (): SpeechRecognitionInstance;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

const SYMPTOM_CHIPS = [
  { key: "fever", emoji: "🌡️" },
  { key: "cough", emoji: "🤧" },
  { key: "headache", emoji: "🤕" },
  { key: "chest pain", emoji: "💔" },
  { key: "shortness of breath", emoji: "😮‍💨" },
  { key: "breathing difficulty", emoji: "🫁" },
  { key: "fatigue", emoji: "😴" },
  { key: "loss of appetite", emoji: "🍽️" },
  { key: "vomiting", emoji: "🤢" },
  { key: "diarrhea", emoji: "💧" },
];

interface SymptomEntryPageProps {
  onNavigate: (page: Page) => void;
  onSymptomsReady: (symptoms: string[], rawText: string) => void;
}

export function SymptomEntryPage({
  onNavigate,
  onSymptomsReady,
}: SymptomEntryPageProps) {
  const { t, language } = useLanguage();
  const [textInput, setTextInput] = useState("");
  const [selectedChips, setSelectedChips] = useState<Set<string>>(new Set());
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [voiceStatus, setVoiceStatus] = useState<
    "idle" | "recording" | "processing"
  >("idle");
  const [voiceSupported] = useState(() => {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  });
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const toggleChip = (symptomKey: string) => {
    setSelectedChips((prev) => {
      const next = new Set(prev);
      if (next.has(symptomKey)) {
        next.delete(symptomKey);
      } else {
        next.add(symptomKey);
      }
      return next;
    });
  };

  const startRecording = () => {
    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = language === "te" ? "te-IN" : "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) {
        setTranscript(finalTranscript);
        setVoiceStatus("processing");
      }
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setVoiceStatus("idle");
    };

    recognition.onend = () => {
      setIsRecording(false);
      setVoiceStatus((prev) => (prev === "recording" ? "idle" : prev));
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
    setVoiceStatus("recording");
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
    setVoiceStatus("idle");
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleAnalyze = (activeTab: string) => {
    let symptoms: string[] = [];
    let rawText = "";

    if (activeTab === "type") {
      // Combine text input and selected chips
      const textSymptoms = extractSymptomsFromText(textInput);
      const chipSymptoms = Array.from(selectedChips);
      symptoms = [...new Set([...textSymptoms, ...chipSymptoms])];
      rawText = textInput;
      if (chipSymptoms.length > 0) {
        rawText += (rawText ? ", " : "") + chipSymptoms.join(", ");
      }
    } else {
      // Voice tab
      const voiceSymptoms = extractSymptomsFromText(transcript);
      symptoms = voiceSymptoms;
      rawText = transcript;
    }

    onSymptomsReady(symptoms, rawText);
    onNavigate("confirmation");
  };

  const [activeTab, setActiveTab] = useState("type");

  const voiceStatusText = () => {
    switch (voiceStatus) {
      case "recording":
        return t("voiceRecording");
      case "processing":
        return t("voiceProcessing");
      default:
        return t("voiceTap");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col page-enter">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-4 bg-card border-b border-border sticky top-0 z-10">
        <button
          type="button"
          onClick={() => onNavigate("dashboard")}
          className="touch-target w-12 h-12 flex items-center justify-center rounded-xl hover:bg-secondary transition-colors"
          aria-label={t("back")}
        >
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-xl font-bold font-display">{t("symptomEntry")}</h1>
      </header>

      {/* Content */}
      <main className="flex-1 px-4 py-6 pb-28 max-w-lg mx-auto w-full">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-6 h-12">
            <TabsTrigger
              data-ocid="symptom.tab"
              value="type"
              className="flex-1 text-base font-semibold"
            >
              ✍️ {t("typeTab")}
            </TabsTrigger>
            <TabsTrigger
              data-ocid="symptom.tab"
              value="voice"
              className="flex-1 text-base font-semibold"
            >
              🎙️ {t("voiceTab")}
            </TabsTrigger>
          </TabsList>

          {/* Text Tab */}
          <TabsContent value="type" className="space-y-5">
            <Textarea
              data-ocid="symptom.input"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder={t("textPlaceholder")}
              className="min-h-[120px] text-base resize-none border-2 focus:border-primary"
              style={{ fontSize: "17px", lineHeight: "1.6" }}
            />

            {/* Symptom chips */}
            <div>
              <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
                {t("quickSymptoms")}
              </p>
              <div className="flex flex-wrap gap-2">
                {SYMPTOM_CHIPS.map((chip, idx) => {
                  const isSelected = selectedChips.has(chip.key);
                  return (
                    <button
                      type="button"
                      key={chip.key}
                      data-ocid={`symptom.toggle.${idx + 1}`}
                      onClick={() => toggleChip(chip.key)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all touch-target ${
                        isSelected
                          ? "border-primary bg-secondary text-primary shadow-sm"
                          : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                      }`}
                      aria-pressed={isSelected}
                    >
                      <span>{chip.emoji}</span>
                      <span className="capitalize">{chip.key}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          {/* Voice Tab */}
          <TabsContent value="voice" className="space-y-6">
            {!voiceSupported ? (
              <div className="bg-risk-moderate-bg border border-risk-moderate rounded-xl p-4 text-risk-moderate-text">
                <p className="text-base font-medium">{t("voiceNoSupport")}</p>
              </div>
            ) : (
              <>
                {/* Mic button */}
                <div className="flex flex-col items-center py-6">
                  <AnimatePresence mode="wait">
                    <motion.button
                      key={isRecording ? "recording" : "idle"}
                      onClick={isRecording ? stopRecording : startRecording}
                      className={`w-28 h-28 rounded-full flex items-center justify-center shadow-card transition-all ${
                        isRecording
                          ? "pulse-ring-critical"
                          : "hover:shadow-card-hover"
                      }`}
                      style={{
                        background: isRecording
                          ? "linear-gradient(135deg, oklch(0.55 0.23 27), oklch(0.48 0.22 27))"
                          : "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
                      }}
                      whileTap={{ scale: 0.92 }}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      aria-label={
                        isRecording ? "Stop recording" : "Start recording"
                      }
                      aria-live="polite"
                    >
                      {isRecording ? (
                        <MicOff size={36} color="white" />
                      ) : (
                        <Mic size={36} color="white" />
                      )}
                    </motion.button>
                  </AnimatePresence>

                  <p
                    className={`mt-4 text-base font-semibold ${
                      isRecording
                        ? "text-risk-critical-text animate-pulse"
                        : "text-muted-foreground"
                    }`}
                    aria-live="polite"
                  >
                    {voiceStatusText()}
                  </p>
                </div>

                {/* Transcript display */}
                {(transcript || voiceStatus === "processing") && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-secondary rounded-xl p-4 border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                        {t("voiceTranscript")}
                      </p>
                      {transcript && (
                        <button
                          type="button"
                          onClick={() => {
                            setTranscript("");
                            setVoiceStatus("idle");
                          }}
                          className="text-muted-foreground hover:text-foreground p-1"
                          aria-label="Clear transcript"
                        >
                          <RotateCcw size={14} />
                        </button>
                      )}
                    </div>
                    <p className="text-base leading-relaxed">
                      {transcript || "..."}
                    </p>
                  </motion.div>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Analyze button */}
        <div className="mt-6">
          <Button
            data-ocid="symptom.submit_button"
            onClick={() => handleAnalyze(activeTab)}
            className="w-full py-6 text-lg font-bold font-display rounded-xl touch-target"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.14 175), oklch(0.45 0.16 175))",
              color: "oklch(0.99 0 0)",
              minHeight: "60px",
            }}
            disabled={
              activeTab === "type"
                ? textInput.trim() === "" && selectedChips.size === 0
                : transcript.trim() === ""
            }
          >
            🔍 {t("analyzeButton")}
          </Button>
        </div>
      </main>
    </div>
  );
}
