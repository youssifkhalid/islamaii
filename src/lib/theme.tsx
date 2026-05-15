import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Theme = "aurora" | "mihrab" | "noor" | "cosmos";

export const THEMES = [
  { id: "aurora", name: "Aurora", emoji: "🌌", tagline: "ليلي ذهبي" },
  { id: "mihrab", name: "Mihrab", emoji: "🕌", tagline: "كلاسيكي عثماني" },
  { id: "noor", name: "Noor", emoji: "✨", tagline: "حداثي مينيمال" },
  { id: "cosmos", name: "Cosmos", emoji: "🌠", tagline: "سماء النجوم" },
] as const;

type ThemeType = Theme;

type Ctx = {
  theme: ThemeType;
  setTheme: (t: ThemeType) => void;
};

const ThemeCtx = createContext<Ctx>({
  theme: "aurora",
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeType>("aurora");

  useEffect(() => {
    const saved = localStorage.getItem("islamaii.theme") as ThemeType | null;

    if (saved) {
      setThemeState(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("islamaii.theme", theme);
  }, [theme]);

  return (
    <ThemeCtx.Provider value={{ theme, setTheme: setThemeState }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
