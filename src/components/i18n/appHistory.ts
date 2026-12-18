import { UNSAFE_createBrowserHistory as createBrowserHistory } from "react-router-dom";

type BrowserHistory = ReturnType<typeof createBrowserHistory>;

let appHistory: BrowserHistory | null = null;

/** The one browser history of the app. Pushing a full address here can change language. */
export function getAppHistory(): BrowserHistory {
  appHistory ??= createBrowserHistory({ v5Compat: true });
  return appHistory;
}
