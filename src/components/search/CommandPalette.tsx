import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CATEGORY_ICON_NAMES } from "../../constants/categoryIcons";
import { algorithms } from "../../data/algorithms";
import { APP_ROUTES, type AppRoute } from "../../constants/routes";
import { BIG_O_LESSON_ID } from "../../data/course";
import { isAlgorithmAvailable } from "../../types/algorithm";
import { normalizeText } from "../../utils/catalogFilter";
import { findLastVisitedId, readVisitHistory } from "../../utils/visitHistory";
import {
  RESUME_NAVIGATION_STATE,
  hasSnapshot,
} from "../../utils/visualizerSnapshot";
import { Icon, type IconName } from "../ui/Icon";

interface PaletteEntry {
  key: string;
  route: AppRoute;
  title: string;
  description: string;
  icon: IconName;
  /** Other words that find this entry. */
  keywords: string;
  complexity?: string;
  /** Opens the visualizer with its last saved data instead of fresh data. */
  resume?: boolean;
}

interface CommandPaletteProps {
  onClose: () => void;
}

const LISTBOX_ID = "command-palette-listbox";

/** Writes a complexity the way people type it: "O(n²)", "o(n^2)" and "n2" all match. */
function compactComplexity(text: string): string {
  return text.normalize("NFKC").toLowerCase().replace(/[\s^]/g, "");
}

function matchRank(
  entry: PaletteEntry,
  query: string,
): number | null {
  const title = normalizeText(entry.title);
  if (title.startsWith(query)) {
    return 0;
  }
  if (title.includes(query)) {
    return 1;
  }
  if (normalizeText(entry.keywords).includes(query)) {
    return 2;
  }
  if (normalizeText(entry.description).includes(query)) {
    return 3;
  }
  const complexityQuery = compactComplexity(query);
  if (
    entry.complexity &&
    complexityQuery.length > 1 &&
    compactComplexity(entry.complexity).includes(complexityQuery)
  ) {
    return 4;
  }
  return null;
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const { t } = useTranslation("common");
  const { t: tCatalog } = useTranslation("catalog");
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const [lastVisitedId] = useState(() => {
    const resumableIds = algorithms
      .filter(isAlgorithmAvailable)
      .map((algorithm) => algorithm.id)
      .filter((id) => hasSnapshot(id));
    return findLastVisitedId(readVisitHistory(), resumableIds);
  });

  const entries = useMemo<PaletteEntry[]>(() => {
    const lessons: PaletteEntry[] = algorithms.filter(isAlgorithmAvailable).map((algorithm) => ({
      key: algorithm.id,
      route: algorithm.route,
      title: tCatalog(`algorithms.${algorithm.id}.title`, {
        defaultValue: algorithm.title,
      }),
      description: tCatalog(`algorithms.${algorithm.id}.description`, {
        defaultValue: algorithm.description,
      }),
      icon: CATEGORY_ICON_NAMES[algorithm.category],
      // "priority-queue" is found both as it is written and as "priority queue".
      keywords: [...algorithm.tags, ...algorithm.tags.map((tag) => tag.replaceAll("-", " "))].join(
        " ",
      ),
      complexity: tCatalog(`algorithms.${algorithm.id}.complexity`, {
        defaultValue: algorithm.complexity,
      }),
    }));
    const base: PaletteEntry[] = [
      {
        key: BIG_O_LESSON_ID,
        route: APP_ROUTES.bigONotation,
        title: t("course.bigOLesson"),
        description: t("palette.bigODescription"),
        icon: "gauge",
        keywords: t("palette.bigOKeywords"),
      },
      ...lessons,
      {
        key: "cheat-sheet",
        route: APP_ROUTES.cheatSheet,
        title: tCatalog("cheatSheet.title"),
        description: t("palette.cheatSheetDescription"),
        icon: "table",
        keywords: t("palette.cheatSheetKeywords"),
      },
    ];

    const normalizedQuery = normalizeText(query.trim());
    if (normalizedQuery.length === 0) {
      const resumeEntry = base.find((entry) => entry.key === lastVisitedId);
      return resumeEntry
        ? [{ ...resumeEntry, key: `${resumeEntry.key}-resume`, resume: true }, ...base]
        : base;
    }

    return base
      .map((entry) => ({ entry, rank: matchRank(entry, normalizedQuery) }))
      .filter(
        (item): item is { entry: PaletteEntry; rank: number } =>
          item.rank !== null,
      )
      .sort((left, right) => left.rank - right.rank)
      .map((item) => item.entry);
  }, [lastVisitedId, query, t, tCatalog]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, []);

  useEffect(() => {
    listRef.current?.children[activeIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [activeIndex]);

  const select = (entry: PaletteEntry) => {
    navigate(
      entry.route,
      entry.resume ? { state: RESUME_NAVIGATION_STATE } : undefined,
    );
    onClose();
  };

  const moveActive = (delta: number) => {
    if (entries.length === 0) {
      return;
    }
    setActiveIndex((current) => (current + delta + entries.length) % entries.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActive(1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActive(-1);
        break;
      case "Enter": {
        const entry = entries[activeIndex];
        if (entry) {
          event.preventDefault();
          select(entry);
        }
        break;
      }
      case "Escape":
        event.preventDefault();
        onClose();
        break;
      case "Tab":
        // The input is the only focusable control; keep focus inside the dialog.
        event.preventDefault();
        break;
    }
  };

  const activeEntry = entries[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] short:pt-3"
      onKeyDown={handleKeyDown}
    >
      <div
        className="palette-backdrop absolute inset-0 bg-inverse-surface/50 backdrop-blur-sm"
        onMouseDown={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("palette.title")}
        className="palette-panel relative w-full max-w-xl overflow-hidden rounded-2xl border-2 border-edge bg-surface-container-lowest shadow-[6px_6px_0_var(--color-edge-shadow)]"
      >
        <div className="flex items-center gap-3 border-b-2 border-surface-variant px-4">
          <Icon
            name="search"
            className="text-xl text-on-surface-variant"
            filled={false}
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={LISTBOX_ID}
            aria-autocomplete="list"
            aria-activedescendant={
              activeEntry ? `palette-option-${activeEntry.key}` : undefined
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder={t("palette.placeholder")}
            aria-label={t("palette.title")}
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent py-4 font-body-lg text-body-lg text-on-surface placeholder:text-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            tabIndex={-1}
            onClick={onClose}
            aria-label={t("palette.hints.close")}
            className="-mr-2 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            <Icon name="close" filled={false} />
          </button>
        </div>

        {entries.length === 0 ? (
          <p role="status" className="px-4 py-8 text-center text-sm text-on-surface-variant">
            {t("palette.empty", { query: query.trim() })}
          </p>
        ) : (
          <ul
            ref={listRef}
            id={LISTBOX_ID}
            role="listbox"
            aria-label={t("palette.listLabel")}
            className="max-h-[50dvh] overflow-y-auto overscroll-contain p-2"
          >
            {entries.map((entry, index) => {
              const isActive = index === activeIndex;
              return (
                <li
                  key={entry.key}
                  id={`palette-option-${entry.key}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => select(entry)}
                  className={[
                    "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                    isActive ? "bg-primary-fixed" : "",
                  ].join(" ")}
                >
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-container text-lg text-primary"
                    aria-hidden="true"
                  >
                    <Icon name={entry.icon} filled={false} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-on-surface">
                      {entry.title}
                    </span>
                    <span className="block truncate text-xs text-on-surface-variant">
                      {entry.resume
                        ? t("palette.resume")
                        : entry.description}
                    </span>
                  </span>
                  {entry.complexity && (
                    <span className="shrink-0 rounded-full bg-surface-container px-2 py-0.5 text-xs font-bold text-on-surface-variant">
                      {entry.complexity}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <div className="hidden items-center justify-end gap-4 border-t-2 border-surface-variant bg-surface-container-low px-4 py-2 text-xs text-on-surface-variant [@media(pointer:fine)]:flex">
          <span>↑↓ {t("palette.hints.navigate")}</span>
          <span>↵ {t("palette.hints.open")}</span>
          <span>Esc {t("palette.hints.close")}</span>
        </div>
      </div>
    </div>
  );
}
