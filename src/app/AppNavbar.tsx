"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import DisclosureMenu from "@/components/ui/DisclosureMenu";
import ThemeSwitcher from "./ThemeSwitcher";
import SearchInput from "./SearchInput";

const PAGES = [
  { key: "articles", label: "Articles", href: "/articles" },
  { key: "launches", label: "Launches", href: "/launches", has: true },
  {
    key: "mission",
    label: "Mission Control",
    href: "/mission-control",
    mission: true,
  },
  { key: "blogs", label: "Blogs", href: "/blogs" },
];

const SEARCHABLE = ["/articles", "/blogs", "/launches", "/launches/past"];

export default function AppNavbar() {
  const pathname = usePathname();
  const [date, setDate] = useState({ long: "", short: "" });
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const now = new Date();
    setDate({
      long: now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      short: now.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
    });
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        requestAnimationFrame(() => mobileTriggerRef.current?.focus());
      }
    };

    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => mobileCloseRef.current?.focus());
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  const trapMobileFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      mobileOverlayRef.current?.querySelectorAll<HTMLElement>("a, button") ??
        [],
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const isActive = (key: string) =>
    key === "mission"
      ? pathname.startsWith("/mission-control")
      : pathname.startsWith(`/${key}`);

  const showSearch = SEARCHABLE.includes(pathname);

  return (
    <>
      {/* utility bar */}
      <div className="util">
        <div className="wrap">
          <div className="live">
            <span className="dot" aria-hidden="true"></span>
            <span className="wide-label">Live · Tracking the next window</span>
            <span className="short-label">Launch tracking</span>
          </div>
          <div className="r">
            <span className="wide-label" suppressHydrationWarning>
              {date.long}
            </span>
            <span className="short-label" suppressHydrationWarning>
              {date.short}
            </span>
            <ThemeSwitcher />
          </div>
        </div>
      </div>

      {/* masthead */}
      <header className="masthead">
        <div className="wrap">
          <div className="eyebrow">Dispatches from low orbit and beyond</div>
          <Link className="nameplate" href="/">
            News <span className="from">from</span> Space
          </Link>
        </div>
      </header>

      {/* nav */}
      <nav className="primary">
        <div className="wrap nav-desktop">
          {PAGES.map((p) => {
            if (p.has) {
              return (
                <DisclosureMenu
                  key={p.key}
                  label="Launches"
                  trigger={(triggerProps) => (
                    <button
                      {...triggerProps}
                      className={["navlink", isActive(p.key) ? "active" : ""]
                        .filter(Boolean)
                        .join(" ")}
                      aria-label="Launches menu"
                      aria-current={isActive(p.key) ? "page" : undefined}
                    >
                      {p.label}
                      <span className="navlink__chevron">⌄</span>
                    </button>
                  )}
                >
                  <Link
                    className="disclosure-menu__item"
                    href="/launches"
                    role="menuitem"
                    tabIndex={-1}
                  >
                    Upcoming
                  </Link>
                  <Link
                    className="disclosure-menu__item"
                    href="/launches/past"
                    role="menuitem"
                    tabIndex={-1}
                  >
                    Past
                  </Link>
                </DisclosureMenu>
              );
            }
            return (
              <Link
                key={p.key}
                href={p.href}
                className={[
                  "navlink",
                  p.mission ? "mission" : "",
                  isActive(p.key) ? "active" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isActive(p.key) ? "page" : undefined}
              >
                {p.mission && <span className="ld" aria-hidden="true"></span>}
                {p.label}
              </Link>
            );
          })}

          {showSearch && (
            <div className="nav-search">
              <Suspense>
                <SearchInput />
              </Suspense>
            </div>
          )}
        </div>
        <div className="wrap nav-mobile">
          <button
            className={`mobile-sections${mobileOpen ? "is-open" : ""}`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-sections-overlay"
            onClick={() => setMobileOpen((open) => !open)}
            ref={mobileTriggerRef}
          >
            <span className="mobile-sections__icon" aria-hidden="true">
              <span />
              <span />
            </span>
            Sections
          </button>
          <Link
            href="/mission-control"
            className={["mobile-mission", isActive("mission") ? "active" : ""]
              .filter(Boolean)
              .join(" ")}
            aria-current={isActive("mission") ? "page" : undefined}
          >
            <span className="ld" aria-hidden="true"></span> Mission Control
          </Link>
        </div>
        {mobileOpen ? (
          <div
            className="mobile-nav-overlay"
            id="mobile-sections-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site sections"
            onKeyDown={trapMobileFocus}
            ref={mobileOverlayRef}
          >
            <div className="mobile-nav-overlay__top">
              <span className="kicker">Navigate the front page</span>
              <button
                className="mobile-nav-overlay__close"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sections menu"
                ref={mobileCloseRef}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>
            <div className="mobile-nav-overlay__links">
              <Link href="/articles">
                <span>01</span> Articles
              </Link>
              <Link href="/launches">
                <span>02</span> Upcoming launches
              </Link>
              <Link href="/launches/past">
                <span>03</span> Launch archive
              </Link>
              <Link href="/mission-control">
                <span>04</span> Mission Control
              </Link>
              <Link href="/blogs">
                <span>05</span> The Logbook
              </Link>
            </div>
            <p className="mobile-nav-overlay__note">
              Reporting, launch windows, and mission data from low orbit and
              beyond.
            </p>
          </div>
        ) : null}
        {showSearch ? (
          <div className="wrap mobile-search">
            <Suspense>
              <SearchInput />
            </Suspense>
          </div>
        ) : null}
      </nav>
    </>
  );
}
