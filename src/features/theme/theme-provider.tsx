"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

interface ThemeProviderProps {
  readonly children: ReactNode;
}

const STORAGE_KEY = "silvanova-theme";

function LegacyThemeMigration() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (theme === "system") {
      setTheme("dark");
    }
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "system") {
        window.localStorage.setItem(STORAGE_KEY, "dark");
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, [theme, setTheme]);

  return null;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="dark"
      themes={["light", "dark"]}
      enableSystem={false}
      enableColorScheme
      storageKey={STORAGE_KEY}
    >
      <LegacyThemeMigration />
      {children}
    </NextThemesProvider>
  );
}
