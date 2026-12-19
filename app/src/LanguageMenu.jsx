import { useEffect, useId, useRef, useState } from "react";
import { SUPPORTED_LOCALES, t } from "../i18n.js";
import { LocaleFlag } from "./LocaleFlag.jsx";

export function LanguageMenu({ locale, onLocaleChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    function handlePointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectLocale(code) {
    onLocaleChange(code);
    setOpen(false);
    buttonRef.current?.focus();
  }

  return (
    <div className="relative shrink-0" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="flex w-full min-w-44 cursor-pointer items-center justify-between gap-3 border-2 border-black bg-white px-2.5 py-1.5 font-[inherit] text-black"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t(locale, "languageLabel")}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="flex items-center gap-2">
          <LocaleFlag locale={locale} />
          {t(locale, "localeName")}
        </span>
        <span aria-hidden="true">{open ? "▴" : "▾"}</span>
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t(locale, "languageLabel")}
          className="absolute right-0 z-10 mt-1 w-full min-w-44 list-none border-2 border-black bg-white p-0"
        >
          {SUPPORTED_LOCALES.map((code) => {
            const selected = code === locale;
            return (
              <li
                key={code}
                role="option"
                aria-selected={selected}
                tabIndex={0}
                className={
                  selected
                    ? "flex cursor-pointer items-center gap-2 bg-black px-2.5 py-1.5 text-white"
                    : "flex cursor-pointer items-center gap-2 bg-white px-2.5 py-1.5 text-black"
                }
                onClick={() => selectLocale(code)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    selectLocale(code);
                  }
                }}
              >
                <LocaleFlag locale={code} />
                {t(code, "localeName")}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
