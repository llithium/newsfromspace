import assert from "node:assert/strict";
import test from "node:test";
import {
  buildPageUrl,
  buildSearchUrl,
  cleanSummary,
  dayKey,
  formatDate,
  isCompletedStatus,
  isCountdownExpired,
  normalizePage,
  selectNextLaunch,
} from "./utils.ts";

test("cleanSummary removes syndicated WordPress boilerplate", () => {
  assert.equal(
    cleanSummary(
      "A concise report. The post A concise report appeared first on SpaceNews.",
    ),
    "A concise report.",
  );
  assert.equal(
    cleanSummary(
      "A concise report… The post A concise report appeared first on NASASpaceFlight.com.",
    ),
    "A concise report…",
  );
});

test("normalizePage accepts only positive page numbers", () => {
  assert.equal(normalizePage("3"), 3);
  assert.equal(normalizePage("-2"), 1);
  assert.equal(normalizePage("space"), 1);
});

test("query builders safely encode searches", () => {
  assert.equal(
    buildSearchUrl("/articles", " Moon & Mars "),
    "/articles?q=Moon+%26+Mars",
  );
  assert.equal(
    buildPageUrl("/blogs", 2, "ISS & Moon"),
    "/blogs?q=ISS+%26+Moon&page=2",
  );
});

test("selectNextLaunch ignores completed and expired launches", () => {
  const now = Date.parse("2026-07-19T12:00:00Z");
  const launches = [
    { window_start: "2026-07-19T11:00:00Z", status: { abbrev: "Go" } },
    { window_start: "2026-07-19T13:00:00Z", status: { abbrev: "Success" } },
    { window_start: "2026-07-19T14:00:00Z", status: { abbrev: "Go" } },
  ];
  assert.equal(
    selectNextLaunch(launches, now)?.window_start,
    "2026-07-19T14:00:00Z",
  );
});

test("expired countdowns are identified at and after the window", () => {
  const now = Date.parse("2026-07-19T12:00:00Z");
  assert.equal(isCountdownExpired("2026-07-19T12:00:00Z", now), true);
  assert.equal(isCountdownExpired("2026-07-19T12:01:00Z", now), false);
});

// The SSR contract: the default output must not depend on the machine's clock
// settings, or the server and the browser render different HTML.
test("formatDate ignores the ambient time zone", () => {
  const instant = "2026-07-27T18:34:00Z";
  const original = process.env.TZ;
  try {
    process.env.TZ = "UTC";
    const asUtcHost = formatDate(instant);
    process.env.TZ = "Asia/Tokyo";
    const asTokyoHost = formatDate(instant);
    assert.equal(asUtcHost, asTokyoHost);
    assert.match(asUtcHost, /UTC/);
  } finally {
    process.env.TZ = original;
  }
});

test("formatDate honours an explicit time zone", () => {
  const instant = "2026-07-27T18:34:00Z";
  assert.equal(
    formatDate(instant, "America/New_York"),
    "Jul 27, 2026, 2:34 PM",
  );
  assert.notEqual(formatDate(instant, "America/New_York"), formatDate(instant));
});

test("dayKey buckets by the calendar day of the given zone", () => {
  // 01:30 UTC on the 28th is still the evening of the 27th in New York.
  const instant = "2026-07-28T01:30:00Z";
  assert.equal(dayKey(instant), "2026-07-28");
  assert.equal(dayKey(instant, "America/New_York"), "2026-07-27");
  assert.equal(dayKey(instant, "Asia/Tokyo"), "2026-07-28");
});

test("isCompletedStatus separates flown launches from scheduled ones", () => {
  for (const abbrev of ["Success", "Failure", "Partial Failure", "success"]) {
    assert.equal(isCompletedStatus(abbrev), true, abbrev);
  }
  for (const abbrev of ["Go", "TBD", "TBC", "Hold", undefined, null]) {
    assert.equal(isCompletedStatus(abbrev), false, String(abbrev));
  }
});
