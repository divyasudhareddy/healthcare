import {
  Camera,
  ClipboardList,
  HelpCircle,
  Home,
  Hospital,
} from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import type { Page } from "../types";

interface BottomNavProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const { t } = useLanguage();

  const tabs = [
    {
      page: "dashboard" as Page,
      label: t("dashboard"),
      icon: Home,
      ocid: "nav.link.1",
    },
    {
      page: "hospitals" as Page,
      label: t("hospitals"),
      icon: Hospital,
      ocid: "nav.link.2",
    },
    {
      page: "history" as Page,
      label: t("history"),
      icon: ClipboardList,
      ocid: "nav.link.3",
    },
    {
      page: "photo-upload" as Page,
      label: t("photoUpload"),
      icon: Camera,
      ocid: "nav.link.4",
    },
    {
      page: "help" as Page,
      label: t("help"),
      icon: HelpCircle,
      ocid: "nav.link.5",
    },
  ];

  const isActive = (page: Page) => {
    if (page === "dashboard") {
      return currentPage === "dashboard" || currentPage === "home";
    }
    return currentPage === page;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-area-inset-bottom">
      <div className="max-w-lg mx-auto flex">
        {tabs.map((tab) => {
          const active = isActive(tab.page);
          const Icon = tab.icon;
          return (
            <button
              type="button"
              key={tab.page}
              data-ocid={tab.ocid}
              onClick={() => onNavigate(tab.page)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 px-1 touch-target transition-all relative ${
                active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={tab.label}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                size={21}
                strokeWidth={active ? 2.5 : 2}
                className={active ? "text-primary" : ""}
              />
              <span
                className={`text-xs font-medium ${active ? "text-primary" : ""}`}
                style={{ fontSize: "10px" }}
              >
                {tab.label}
              </span>
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-b-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
