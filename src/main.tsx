import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { LanguageProvider } from "./context/LanguageContext.tsx";
import { NarrationProvider } from "./context/NarrationContext.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <LanguageProvider>
    <NarrationProvider>
      <App />
    </NarrationProvider>
  </LanguageProvider>
);
