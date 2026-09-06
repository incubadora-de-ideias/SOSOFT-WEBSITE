import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language, LANGUAGE_STORAGE_KEY } from "./languageContext";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "pt";

  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) as Language | null;
  if (stored === "pt" || stored === "en") return stored;

  return "pt";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState(prev => (prev === "pt" ? "en" : "pt"));

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// NOTA: este context só guarda o idioma ativo. A tradução real dos textos
// (dicionário PT/EN + função t()) fica para uma próxima etapa, quando
// avançarmos para o conteúdo das páginas — aqui só resolvemos o navbar.
