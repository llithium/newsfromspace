"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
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
                      <span style={{ marginLeft: 6, color: "var(--ink3)" }}>
                        ⌄
                      </span>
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
          <DisclosureMenu
            label="Sections"
            trigger={(triggerProps) => (
              <button
                {...triggerProps}
                className="mobile-sections"
                aria-label="Open sections menu"
              >
                Sections <span aria-hidden="true">⌄</span>
              </button>
            )}
          >
            <Link
              className="disclosure-menu__item"
              href="/articles"
              role="menuitem"
              tabIndex={-1}
            >
              Articles
            </Link>
            <Link
              className="disclosure-menu__item"
              href="/launches"
              role="menuitem"
              tabIndex={-1}
            >
              Upcoming launches
            </Link>
            <Link
              className="disclosure-menu__item"
              href="/launches/past"
              role="menuitem"
              tabIndex={-1}
            >
              Past launches
            </Link>
            <Link
              className="disclosure-menu__item"
              href="/blogs"
              role="menuitem"
              tabIndex={-1}
            >
              Blogs
            </Link>
          </DisclosureMenu>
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
