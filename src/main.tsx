import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./fonts";
import "./index.css";
import "./i18n";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/layout/ErrorBoundary.tsx";
import { reloadOnStaleBuild } from "./utils/staleBuild.ts";

reloadOnStaleBuild();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
);
