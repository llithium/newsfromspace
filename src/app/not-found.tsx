import Link from "next/link";
import StatusPanel from "@/components/ui/StatusPanel";

export default function NotFound() {
  return (
    <main className="wrap status-page">
      <StatusPanel
        kicker="404 · Course correction"
        title="This transmission has drifted out of range"
        description="The page may have moved, or the address may be incomplete. The latest reporting and launch data are still available from the front page."
      >
        <Link className="btn accent" href="/">
          Open the front page
        </Link>
        <Link className="text-link" href="/articles">
          Browse the latest articles →
        </Link>
      </StatusPanel>
    </main>
  );
}
