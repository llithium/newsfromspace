export const capitalize = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

// Dates must be formatted in an explicit zone. Reading the ambient zone makes
// the output depend on whichever machine renders it, so the server and the
// browser disagree and hydration fails. UTC is the shared starting point;
// components swap in the visitor's zone after mount via useDisplayTimeZone.
export const DISPLAY_TIME_ZONE = "UTC";

export function formatDate(
  date: Date | string,
  timeZone: string = DISPLAY_TIME_ZONE,
): string {
  const formatted = new Date(date).toLocaleString("en-US", {
    timeZone,
    dateStyle: "medium",
    timeStyle: "short",
  });
  // Label the fallback so a pre-hydration reader isn't misled into reading a
  // UTC time as their own. Appended rather than passed as `timeZoneName`,
  // which Intl rejects alongside dateStyle/timeStyle.
  return timeZone === DISPLAY_TIME_ZONE
    ? `${formatted} ${DISPLAY_TIME_ZONE}`
    : formatted;
}

// Stable, sortable YYYY-MM-DD for a given zone. Used as the grouping key for
// day-bucketed lists, where a zone mismatch would otherwise change the number
// of rendered groups rather than just their text.
export function dayKey(
  date: Date | string,
  timeZone: string = DISPLAY_TIME_ZONE,
): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(date));
}

export function cleanSummary(summary: string): string {
  return summary
    .replace(/\s*The post .+? appeared first on [^.]+\.?\s*$/i, "")
    .trim();
}

export function normalizePage(value?: string | null): number {
  const page = Number.parseInt(value ?? "", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

export function normalizeSearch(value?: string | null): string {
  return (value ?? "").trim();
}

export function buildPageUrl(
  pathname: string,
  page: number,
  search?: string | null,
): string {
  const params = new URLSearchParams();
  const query = normalizeSearch(search);
  if (query) params.set("q", query);
  params.set("page", String(Math.max(1, page)));
  return `${pathname}?${params.toString()}`;
}

export function buildSearchUrl(pathname: string, search: string): string {
  const query = normalizeSearch(search);
  return query ? `${pathname}?${new URLSearchParams({ q: query })}` : pathname;
}

export function withSearchParam(url: string, search?: string | null): string {
  const result = new URL(url);
  const query = normalizeSearch(search);
  if (query) result.searchParams.set("search", query);
  return result.toString();
}

export interface LaunchWindow {
  window_start: Date | string;
  status?: { abbrev?: string } | null;
  webcast_live?: boolean;
}

const COMPLETED_LAUNCH_STATUSES = new Set([
  "success",
  "failure",
  "partial failure",
]);

// Clock-free upcoming/past test. Prefer this wherever the answer is rendered,
// since reading Date.now() during render makes the markup non-deterministic.
export function isCompletedStatus(abbrev?: string | null): boolean {
  return COMPLETED_LAUNCH_STATUSES.has(abbrev?.toLowerCase() ?? "");
}

export function isUpcomingLaunch(
  launch: LaunchWindow,
  now = Date.now(),
): boolean {
  const windowStart = new Date(launch.window_start).getTime();
  return (
    Number.isFinite(windowStart) &&
    !isCompletedStatus(launch.status?.abbrev) &&
    (windowStart > now || launch.webcast_live === true)
  );
}

export function selectNextLaunch<T extends LaunchWindow>(
  launches: T[],
  now = Date.now(),
): T | undefined {
  return launches
    .filter((launch) => isUpcomingLaunch(launch, now))
    .sort(
      (a, b) =>
        new Date(a.window_start).getTime() - new Date(b.window_start).getTime(),
    )[0];
}

export function isCountdownExpired(
  date: Date | string,
  now = Date.now(),
): boolean {
  return new Date(date).getTime() <= now;
}
