import { useState, useEffect } from "react";

export function useTheme() {
  const [theme, setTheme] = useState("neon");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return {
    theme,
    setTheme,
  };
}