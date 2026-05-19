import React, { createContext, useState, useContext, useEffect } from "react";
import { translations } from "../data/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem("rohan_lang");
    return saved === "bn" ? "bn" : "en";
  });

  useEffect(() => {
    localStorage.setItem("rohan_lang", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "bn" : "en"));
  };

  const t = (key, interpolations = {}) => {
    const text = translations[language][key] || translations["en"][key] || key;
    let result = text;
    Object.keys(interpolations).forEach((placeholder) => {
      result = result.replace(`{${placeholder}}`, interpolations[placeholder]);
    });
    return result;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
