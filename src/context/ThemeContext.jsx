import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

export const ThemeProvider = ({children}) => {
  const [theme, setTheme] = useState("light");
  const themeHandler = () => {
    setTheme((prev) => prev == "dark" ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider value={{ theme,themeHandler }}>
      {children}
    </ThemeContext.Provider>
  );
};


export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
};