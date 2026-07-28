"use client";
import { useEffect, useState } from "react";
import { DISPLAY_TIME_ZONE } from "./utils";

// Returns DISPLAY_TIME_ZONE for the server render and the first client render,
// then the visitor's own zone once mounted. Keeping the initial value fixed is
// what makes the two passes agree; the swap happens in a later re-render, which
// React is happy to accept. Same shape as the `mounted` guard in CountdownTimer.
export function useDisplayTimeZone(): string {
  const [timeZone, setTimeZone] = useState(DISPLAY_TIME_ZONE);

  useEffect(() => {
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  return timeZone;
}
