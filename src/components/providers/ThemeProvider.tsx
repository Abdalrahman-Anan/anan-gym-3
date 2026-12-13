"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = Readonly<{
  theme: Theme;
  resolvedTheme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
}>;

const ThemeContext = createContext<ThemeContextValue | null>(null);
let currentTheme: Theme = "light";
const themeListeners = new Set<() => void>();

function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener);
  return () => themeListeners.delete(listener);
}

function getThemeSnapshot() {
  return currentTheme;
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function updateTheme(value: SetStateAction<Theme>) {
  currentTheme = typeof value === "function" ? value(currentTheme) : value;
  document.documentElement.dataset.theme = currentTheme;

  try {
    window.localStorage.setItem("theme", currentTheme);
  } catch {
    // Theme still works for this session without persistent browser storage.
  }

  themeListeners.forEach((listener) => listener());
}

export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return value;
}

export function ThemeProvider({ children }: Readonly<{ children: ReactNode }>) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    let storedTheme: Theme = "light";

    try {
      storedTheme = window.localStorage.getItem("theme") === "dark" ? "dark" : "light";
    } catch {
      // Keep the light theme when browser storage is unavailable.
    }

    document.documentElement.dataset.theme = storedTheme;
    updateTheme(storedTheme);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme: theme, setTheme: updateTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
