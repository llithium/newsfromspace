"use client";

import { useEffect } from "react";
import Link from "next/link";
import StatusPanel from "./StatusPanel";

export default function RouteError({
  error,
  reset,
  kicker = "Signal interrupted",
}: {
  error: Error & { digest?: string };
  reset: () => void;
  kicker?: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="wrap status-page">
      <StatusPanel
        kicker={kicker}
        title="We could not load this transmission"
        description="The data feed did not respond. Try the request again, or return to the front page while the connection recovers."
      >
        <button className="btn accent" onClick={reset}>
          Try again
        </button>
        <Link className="text-link" href="/">
          Return to the front page →
        </Link>
      </StatusPanel>
    </main>
  );
}
