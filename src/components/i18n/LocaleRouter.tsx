import { startTransition, useLayoutEffect, useState, type ReactNode } from "react";
import { Router } from "react-router-dom";
import i18n from "../../i18n";
import { localeBasename, localeFromPathname } from "../../i18n/localeRoutes";
import { getAppHistory } from "./appHistory";

/**
 * Same as BrowserRouter, except the basename follows the address: `/es/...` is
 * the Spanish app and the rest is English. The language changes in the same
 * render as the address, so links, texts and the page always agree.
 */
export function LocaleRouter({ children }: { children: ReactNode }) {
  const history = getAppHistory();
  const [state, setState] = useState({
    action: history.action,
    location: history.location,
  });

  useLayoutEffect(
    () =>
      history.listen((update) => {
        startTransition(() => {
          const locale = localeFromPathname(update.location.pathname);
          if (i18n.language !== locale) {
            void i18n.changeLanguage(locale);
          }
          setState(update);
        });
      }),
    [history],
  );

  return (
    <Router
      basename={localeBasename(localeFromPathname(state.location.pathname))}
      location={state.location}
      navigationType={state.action}
      navigator={history}
    >
      {children}
    </Router>
  );
}
