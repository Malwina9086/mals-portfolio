import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useI18n } from "../i18n";
import { useTheme } from "../utils/theme";
import { linkedInUrl } from "../data/links";
import BrandLogo from "./BrandLogo";

const NAV = [
  { to: "/", key: "nav.home" },
  { to: "/work", key: "nav.work" },
  { to: "/contact", key: "nav.contact" },
  { to: "/resume", key: "nav.resume" },
];

const BTN_SQ =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-chip hover:bg-violet-placeholder motion-safe:transition-colors";

function desktopLinkClass({ isActive }: { isActive: boolean }) {
  return [
    "link-underline whitespace-nowrap px-2 py-2 text-sm",
    isActive
      ? "font-semibold text-emerald link-underline--active"
      : "font-medium hover:text-emerald",
  ].join(" ");
}

function IconGitHub(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.4-3.9-1.4-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.04 1.77 2.73 1.26 3.4.96.11-.76.41-1.26.75-1.55-2.57-.29-5.28-1.28-5.28-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.2 1.18.93-.26 1.93-.39 2.92-.39.99 0 1.99.13 2.92.39 2.22-1.49 3.2-1.18 3.2-1.18.63 1.6.23 2.78.11 3.07.75.81 1.2 1.84 1.2 3.1 0 4.43-2.71 5.41-5.29 5.69.42.36.8 1.07.8 2.16v3.2c0 .31.2.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function IconLinkedIn(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4v16h-4V8ZM8 8h3.8v2.2h.05c.53-1 1.82-2.2 3.75-2.2C19.6 8 21 10.06 21 13.7V24h-4v-9c0-2.14-.76-3.6-2.66-3.6-1.45 0-2.31.98-2.69 1.93-.14.34-.17.82-.17 1.3V24H8V8Z" />
    </svg>
  );
}

function IconSun() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  );
}

function IconMoon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
    </svg>
  );
}

function SocialLinks() {
  return (
    <>
      <a
        href="https://github.com/Malwina9086"
        target="_blank"
        rel="noopener noreferrer"
        className={BTN_SQ}
        aria-label="GitHub"
        title="GitHub"
      >
        <IconGitHub className="h-5 w-5" />
      </a>

      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={BTN_SQ}
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <IconLinkedIn className="h-5 w-5" />
      </a>
    </>
  );
}

export default function Navbar() {
  const { lang, setLang, t } = useI18n();
  const { theme, toggle } = useTheme();
  const { pathname } = useLocation();

  const dark = theme === "dark";
  const themeLabel = dark ? t("theme.light") : t("theme.dark");
  const langLabel =
    lang === "pl" ? "Switch language to English" : "Zmień język na polski";

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const panelRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const toggleLang = () => setLang(lang === "pl" ? "en" : "pl");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");

    const onResize = () => {
      if (desktop.matches) {
        setOpen(false);
      }
    };

    desktop.addEventListener("change", onResize);

    return () => desktop.removeEventListener("change", onResize);
  }, []);

  useEffect(() => {
  const panel = panelRef.current;
  const menuButton = menuButtonRef.current;

  if (!panel || !open) return;
    const previousOverflow = document.body.style.overflow;

    if (!panel.open) {
      panel.showModal();
    }

    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    return () => {
      if (panel.open) {
        panel.close();
      }

      document.body.style.overflow = previousOverflow;

      if (menuButton?.getClientRects().length) {
  menuButton.focus({ preventScroll: true });
}
    };
  }, [open]);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-[70] h-16 md:h-20",
          "border-b border-border bg-surface text-foreground",
          scrolled ? "shadow-sm" : "",
        ].join(" ")}
      >
        <nav
          aria-label={t("nav.menu")}
          className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8"
        >
          <BrandLogo />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-4 xl:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={desktopLinkClass}
              >
                {t(item.key)}
              </NavLink>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Tablet and desktop controls */}
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={toggle}
                className={BTN_SQ}
                aria-label={themeLabel}
                title={themeLabel}
              >
                {dark ? <IconSun /> : <IconMoon />}
              </button>

              <button
                type="button"
                onClick={toggleLang}
                className={`${BTN_SQ} text-sm font-semibold`}
                aria-label={langLabel}
                title={langLabel}
              >
                {lang.toUpperCase()}
              </button>
            </div>

            {/* Desktop social links */}
            <div className="hidden items-center gap-2 xl:flex">
              <SocialLinks />
            </div>

            {/* Mobile and tablet menu button */}
            <button
              ref={menuButtonRef}
              type="button"
              className={`${BTN_SQ} xl:hidden`}
              aria-label={t("nav.openMenu")}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile and tablet dialog */}
      <dialog
        id="mobile-menu"
        ref={panelRef}
        aria-label={t("nav.menu")}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setOpen(false);
          }
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-y-auto bg-transparent p-4 text-foreground backdrop:bg-black/55 backdrop:backdrop-blur-sm"
      >
        <div className="mx-auto max-w-lg rounded-2xl border border-violet-chip bg-surface p-4 shadow-2xl">
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="font-semibold">
              {t("nav.menu")}
            </span>

            <button
              type="button"
              className={BTN_SQ}
              aria-label={t("nav.closeMenu")}
              onClick={() => setOpen(false)}
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label={t("nav.menu")} className="space-y-1">
            {NAV.map((item, i) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                ref={i === 0 ? firstLinkRef : undefined}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    "mobile-item flex items-center justify-between rounded-xl py-3 pl-6 pr-4",
                    "motion-safe:transition-colors",
                    isActive
                      ? "bg-emerald-placeholder font-semibold text-emerald"
                      : "hover:bg-violet-placeholder",
                  ].join(" ")
                }
              >
                {t(item.key)}

                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-border pt-4">
            <button
              type="button"
              onClick={toggle}
              className={BTN_SQ}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {dark ? <IconSun /> : <IconMoon />}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className={`${BTN_SQ} text-sm font-semibold`}
              aria-label={langLabel}
              title={langLabel}
            >
              {lang.toUpperCase()}
            </button>

            <SocialLinks />
          </div>
        </div>
      </dialog>
    </>
  );
}