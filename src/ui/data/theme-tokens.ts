// Theme tokens and CSS variables for the platform-wide theme system
export const themeTokens = {
  light: {
    // App backgrounds
    "--bg-app": "#F7F7F8",
    "--bg-elev-1": "#FFFFFF",
    "--bg-elev-2": "#F3F4F6",

    // Surface colors
    "--surface-card": "#FFFFFF",
    "--surface-subtle": "#FAFAFB",

    // Text colors
    "--text-primary": "#111827",
    "--text-secondary": "#374151",
    "--text-muted": "#6B7280",
    "--text-inverse": "#FFFFFF",

    // Border and divider colors
    "--border": "#E5E7EB",
    "--divider": "#EEF0F3",
    "--focus": "#6F5BFF",
    "--shadow-color": "rgba(17, 24, 39, 0.12)",

    // Accent colors (brand purple)
    "--accent": "#6F5BFF",
    "--accent-strong": "#5B46FF",
    "--accent-soft": "#F1EEFF",

    // Feedback colors
    "--success": "#16A34A",
    "--success-bg": "#ECFDF5",
    "--warning": "#F59E0B",
    "--warning-bg": "#FFFBEB",
    "--error": "#DC2626",
    "--error-bg": "#FEF2F2",

    // Chart specific
    "--chart-grid": "#F3F4F6",
    "--chart-text": "#6B7280",
    "--chart-1": "#6F5BFF",
    "--chart-2": "#10B981",
    "--chart-3": "#F59E0B",
    "--chart-4": "#EF4444",
    "--chart-5": "#8B5CF6",

    // Line chart specific (brand purple - always consistent)
    "--line-chart-stroke": "#6F5BFF",
    "--line-chart-fill": "rgba(111, 91, 255, 0.2)",
    "--line-chart-gradient-start": "rgba(111, 91, 255, 0.2)",
    "--line-chart-gradient-end": "rgba(111, 91, 255, 0)",
  },

  dark: {
    // App backgrounds
    "--bg-app": "#0F1115",
    "--bg-elev-1": "#131722",
    "--bg-elev-2": "#1B2030",

    // Surface colors
    "--surface-card": "#171B26",
    "--surface-subtle": "#121620",

    // Text colors
    "--text-primary": "#E5E7EB",
    "--text-secondary": "#C7CDD8",
    "--text-muted": "#9AA3AF",
    "--text-inverse": "#111827",

    // Border and divider colors
    "--border": "#2A3242",
    "--divider": "#222A39",
    "--focus": "#8C7BFF",
    "--shadow-color": "rgba(0, 0, 0, 0.6)",

    // Accent colors (brand purple)
    "--accent": "#8C7BFF",
    "--accent-strong": "#B1A6FF",
    "--accent-soft": "#2B2447",

    // Feedback colors
    "--success": "#16A34A",
    "--success-bg": "#0F1A14",
    "--warning": "#F59E0B",
    "--warning-bg": "#1A150A",
    "--error": "#DC2626",
    "--error-bg": "#1B1212",

    // Chart specific
    "--chart-grid": "#2A3242",
    "--chart-text": "#9AA3AF",
    "--chart-1": "#8C7BFF",
    "--chart-2": "#10B981",
    "--chart-3": "#F59E0B",
    "--chart-4": "#EF4444",
    "--chart-5": "#A78BFA",

    // Line chart specific (brand purple - always consistent)
    "--line-chart-stroke": "#8C7BFF",
    "--line-chart-fill": "rgba(140, 123, 255, 0.15)",
    "--line-chart-gradient-start": "rgba(140, 123, 255, 0.15)",
    "--line-chart-gradient-end": "rgba(140, 123, 255, 0)",
  },
};

// CSS string generator for theme variables
export const generateThemeCSS = () => {
  return `
    :root[data-theme="light"] {
      ${Object.entries(themeTokens.light)
        .map(([key, value]) => `${key}: ${value};`)
        .join("\n      ")}
    }
    
    :root[data-theme="dark"] {
      ${Object.entries(themeTokens.dark)
        .map(([key, value]) => `${key}: ${value};`)
        .join("\n      ")}
    }
    
    /* Base theme classes for components */
    .theme-bg-app { background-color: var(--bg-app); }
    .theme-bg-elev-1 { background-color: var(--bg-elev-1); }
    .theme-bg-elev-2 { background-color: var(--bg-elev-2); }
    .theme-surface-card { background-color: var(--surface-card); }
    .theme-surface-subtle { background-color: var(--surface-subtle); }
    
    .theme-text-primary { color: var(--text-primary); }
    .theme-text-secondary { color: var(--text-secondary); }
    .theme-text-muted { color: var(--text-muted); }
    .theme-text-inverse { color: var(--text-inverse); }
    
    .theme-border { border-color: var(--border); }
    .theme-divider { border-color: var(--divider); }
    
    .theme-accent { color: var(--accent); }
    .theme-accent-bg { background-color: var(--accent); }
    .theme-accent-soft-bg { background-color: var(--accent-soft); }
    
    .theme-success { color: var(--success); }
    .theme-success-bg { background-color: var(--success-bg); }
    .theme-warning { color: var(--warning); }
    .theme-warning-bg { background-color: var(--warning-bg); }
    .theme-error { color: var(--error); }
    .theme-error-bg { background-color: var(--error-bg); }
    
    /* Shadow utilities */
    .theme-shadow-sm { box-shadow: 0 1px 2px 0 var(--shadow-color); }
    .theme-shadow { box-shadow: 0 1px 3px 0 var(--shadow-color), 0 1px 2px -1px var(--shadow-color); }
    .theme-shadow-md { box-shadow: 0 4px 6px -1px var(--shadow-color), 0 2px 4px -2px var(--shadow-color); }
    .theme-shadow-lg { box-shadow: 0 10px 15px -3px var(--shadow-color), 0 4px 6px -4px var(--shadow-color); }
    
    /* Focus ring */
    .theme-focus-ring:focus {
      outline: 2px solid var(--focus);
      outline-offset: 2px;
    }
    
    /* Chart styling */
    .theme-chart-grid { stroke: var(--chart-grid); }
    .theme-chart-text { fill: var(--chart-text); }
    
    /* Line chart specific styling */
    .theme-line-chart-stroke { stroke: var(--line-chart-stroke); }
    .theme-line-chart-fill { fill: var(--line-chart-fill); }
    
    /* Preserve tabular numerals for KPIs */
    .tabular-nums {
      font-variant-numeric: tabular-nums;
    }
  `;
};

// Theme management utilities
export type ThemeMode = "light" | "dark" | "system";

export const themeUtils = {
  // Get system preference
  getSystemTheme: (): "light" | "dark" => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }
    return "light";
  },

  // Get stored theme preference
  getStoredTheme: (): ThemeMode => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ui.theme") as ThemeMode;
      return stored || "system";
    }
    return "system";
  },

  // Set theme preference
  setStoredTheme: (theme: ThemeMode) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("ui.theme", theme);
    }
  },

  // Apply theme to document
  applyTheme: (mode: ThemeMode) => {
    if (typeof document !== "undefined") {
      const actualTheme =
        mode === "system" ? themeUtils.getSystemTheme() : mode;
      document.documentElement.setAttribute("data-theme", actualTheme);
    }
  },

  // Initialize theme system
  initializeTheme: () => {
    const storedTheme = themeUtils.getStoredTheme();
    themeUtils.applyTheme(storedTheme);

    // Listen for system theme changes
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", () => {
        const currentTheme = themeUtils.getStoredTheme();
        if (currentTheme === "system") {
          themeUtils.applyTheme("system");
        }
      });
    }

    return storedTheme;
  },
};

export default themeTokens;
