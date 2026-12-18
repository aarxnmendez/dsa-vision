import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./fonts";
import "./index.css";
import "./i18n";
import App from "./App.tsx";
import { LocaleRouter } from "./components/i18n/LocaleRouter.tsx";
import { ErrorBoundary } from "./components/layout/ErrorBoundary.tsx";
import { reloadOnStaleBuild } from "./utils/staleBuild.ts";

reloadOnStaleBuild();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <LocaleRouter>
        <App />
      </LocaleRouter>
    </ErrorBoundary>
  </StrictMode>,
);
