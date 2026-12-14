export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/**
 * Resolves the default theme from the visitor's local wall-clock hour:
 * - Daytime (07:00 – 18:59): Light Mode
 * - Nighttime (19:00 – 06:59): Dark Mode
 */
export function getTimeBasedTheme(date: Date = new Date()): ThemeMode {
  const hour = date.getHours();
  return hour >= 7 && hour < 19 ? "light" : "dark";
}

/**
 * Resolves the initial theme prioritizing any explicit user override stored
 * in localStorage, falling back to time-of-day automatically when unset.
 */
export function resolveInitialTheme(
  storedTheme: string | null | undefined,
  date: Date = new Date(),
): ThemeMode {
  if (storedTheme === "dark" || storedTheme === "light") {
    return storedTheme;
  }
  return getTimeBasedTheme(date);
}

/**
 * Executed synchronously before first paint in `<head>` / top of `<body>` so
 * there is zero flash of the wrong theme on reload.
 */
export const TIME_BASED_THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("theme");var h=new Date().getHours();var d=t==="dark"?true:t==="light"?false:(h<7||h>=19);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;
