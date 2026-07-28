"use client";
import { useDisplayTimeZone } from "@/lib/useDisplayTimeZone";
import { formatDate } from "@/lib/utils";

// Renders a timestamp as UTC on the server, then re-renders in the visitor's
// zone after mount. Works from both server and client component trees, so every
// date on the site can go through it.
export default function LocalTime({
  value,
  className,
}: {
  value: Date | string;
  className?: string;
}) {
  const timeZone = useDisplayTimeZone();

  return (
    <time className={className} dateTime={new Date(value).toISOString()}>
      {formatDate(value, timeZone)}
    </time>
  );
}
