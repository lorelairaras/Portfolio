import { useCallback, useEffect, useState } from "react";

// localStorage can throw in private mode / blocked storage — guard every access
const getSaved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

const getPreferredTheme = () => {
  const saved = getSaved();
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function useTheme() {
  const [theme, setTheme] = useState(getPreferredTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#09090d" : "#fdf7fb");
  }, [theme]);

  // Follow OS preference until the visitor picks a theme themselves
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      if (!getSaved()) setTheme(e.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* preference just won't persist */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
