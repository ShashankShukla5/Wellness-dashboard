import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SunIcon, MoonIcon, MonitorIcon, CheckIcon } from "lucide-react";
import { themeUtils, type ThemeMode } from "@/ui/data/theme-tokens";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className }: ThemeToggleProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeMode>("system");
  const [mounted, setMounted] = useState(false);

  // Initialize theme on mount
  useEffect(() => {
    const theme = themeUtils.initializeTheme();
    setCurrentTheme(theme);
    setMounted(true);
  }, []);

  const handleThemeChange = (theme: ThemeMode) => {
    themeUtils.setStoredTheme(theme);
    themeUtils.applyTheme(theme);
    setCurrentTheme(theme);
  };

  // Get the appropriate icon based on current theme
  const getThemeIcon = () => {
    if (!mounted) return <MonitorIcon className="w-4 h-4" />;

    if (currentTheme === "system") {
      const systemTheme = themeUtils.getSystemTheme();
      return systemTheme === "dark" ? (
        <MoonIcon className="w-4 h-4" />
      ) : (
        <SunIcon className="w-4 h-4" />
      );
    }

    return currentTheme === "dark" ? (
      <MoonIcon className="w-4 h-4" />
    ) : (
      <SunIcon className="w-4 h-4" />
    );
  };

  const themeOptions = [
    {
      value: "light" as ThemeMode,
      label: "Light",
      icon: <SunIcon className="w-4 h-4" />,

      description: "Light appearance",
    },
    {
      value: "dark" as ThemeMode,
      label: "Dark",
      icon: <MoonIcon className="w-4 h-4" />,

      description: "Dark appearance",
    },
    {
      value: "system" as ThemeMode,
      label: "System",
      icon: <MonitorIcon className="w-4 h-4" />,

      description: "Follow system preference",
    },
  ];

  if (!mounted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          "w-9 h-9 p-0 rounded-full hover:bg-slate-100 transition-colors",
          className
        )}
        disabled
      >
        <MonitorIcon className="w-4 h-4 text-slate-600" />
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "w-9 h-9 p-0 rounded-full hover:theme-bg-elev-2 transition-colors theme-focus-ring",
            "theme-text-secondary hover:theme-text-primary",
            className
          )}
          title="Appearance"
        >
          {getThemeIcon()}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className={cn(
          "w-48 theme-surface-card theme-border theme-shadow-md",
          "border rounded-lg p-1"
        )}
      >
        {themeOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            onClick={() => handleThemeChange(option.value)}
            className={cn(
              "flex items-center justify-between px-3 py-2 rounded-md cursor-pointer",
              "hover:theme-bg-elev-2 theme-text-primary",
              "focus:theme-bg-elev-2 focus:outline-none"
            )}
          >
            <div className="flex items-center space-x-3">
              <span className="theme-text-secondary">{option.icon}</span>
              <div>
                <div className="font-medium text-sm">{option.label}</div>
                <div className="text-xs theme-text-muted">
                  {option.description}
                </div>
              </div>
            </div>

            {currentTheme === option.value && (
              <CheckIcon className="w-4 h-4 theme-accent" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Hook for using theme in components
export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>("system");
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedTheme = themeUtils.getStoredTheme();
    setTheme(storedTheme);

    const actualTheme =
      storedTheme === "system" ? themeUtils.getSystemTheme() : storedTheme;
    setResolvedTheme(actualTheme);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const currentTheme = themeUtils.getStoredTheme();
      if (currentTheme === "system") {
        setResolvedTheme(themeUtils.getSystemTheme());
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const setThemeMode = (newTheme: ThemeMode) => {
    themeUtils.setStoredTheme(newTheme);
    themeUtils.applyTheme(newTheme);
    setTheme(newTheme);

    const actualTheme =
      newTheme === "system" ? themeUtils.getSystemTheme() : newTheme;
    setResolvedTheme(actualTheme);
  };

  return {
    theme,
    resolvedTheme,
    setTheme: setThemeMode,
    isLight: resolvedTheme === "light",
    isDark: resolvedTheme === "dark",
  };
}
