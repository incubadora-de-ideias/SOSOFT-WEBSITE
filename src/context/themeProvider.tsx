import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme, THEME_STORAGE_KEY } from "./themeContext";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";

  const stored = window.localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
  if (stored === "light" || stored === "dark") return stored;

  // Por agora arranca sempre em claro — não segue a preferência do sistema,
  // para o dark mode só ativar quando o utilizador escolher explicitamente.
  return "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Aplica a classe "dark" no <html> sempre que o tema mudar,
  // para que as classes dark: do Tailwind funcionem em toda a app.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
