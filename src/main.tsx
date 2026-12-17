import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { currentLanguage, type Language, rememberLanguage } from "./language";
import { Page } from "./Page";

function App() {
  const [language, setLanguage] = useState(currentLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function changeLanguage(next: Language) {
    rememberLanguage(next);
    setLanguage(next);
  }

  return <Page language={language} onChangeLanguage={changeLanguage} />;
}

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no element with the id root");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
