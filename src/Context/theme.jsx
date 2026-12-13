import React, { createContext, useEffect, useState } from "react";

const ThemeContext = createContext();

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
};

const ThemeProvider = ({ children }) => {
  const [themename, setthemename] = useState(getInitialTheme);

  const toggeltheme = () => {
    setthemename((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    const root = document.documentElement;
    if (themename === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    window.localStorage.setItem("portfolio-theme", themename);
  }, [themename]);

  return (
    <ThemeContext.Provider value={[{ themename, setthemename, toggeltheme }]}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeProvider, ThemeContext };
