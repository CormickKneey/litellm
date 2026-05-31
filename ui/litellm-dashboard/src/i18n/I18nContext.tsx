"use client";

import { ConfigProvider } from "antd";
import enUS from "antd/locale/en_US";
import zhCN from "antd/locale/zh_CN";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Language, zhDictionary } from "./translations";

const STORAGE_KEY = "litellm_ui_language";
const DEFAULT_LANGUAGE: Language = "zh";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  /** Translate an English source string. Falls back to the source itself. */
  t: (source: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
};

const applyDayjsLocale = (lang: Language) => {
  dayjs.locale(lang === "zh" ? "zh-cn" : "en");
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);

  // Hydrate the persisted choice on the client. Initial render uses the
  // default to keep server/client markup consistent.
  useEffect(() => {
    const stored = (typeof window !== "undefined" && window.localStorage.getItem(STORAGE_KEY)) as Language | null;
    if (stored === "en" || stored === "zh") {
      setLanguageState(stored);
      applyDayjsLocale(stored);
    } else {
      applyDayjsLocale(DEFAULT_LANGUAGE);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    applyDayjsLocale(lang);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    }
  }, []);

  const t = useCallback(
    (source: string): string => {
      if (language === "zh") {
        return zhDictionary[source] ?? source;
      }
      return source;
    },
    [language],
  );

  const value = useMemo<I18nContextType>(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <I18nContext.Provider value={value}>
      <ConfigProvider locale={language === "zh" ? zhCN : enUS}>{children}</ConfigProvider>
    </I18nContext.Provider>
  );
};
