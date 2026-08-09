import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using News From Space.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="wrap">
      <article className="legal-page">
        <div className="kicker">Site information</div>
        <h1>Terms</h1>
        <p className="legal-page__lede">
          News From Space collects public reporting and mission data into one
          editorial view. Use the site as an informational resource, not as the
          sole source for operational decisions.
        </p>

        <h2>Source material</h2>
        <p>
          Headlines, summaries, imagery, launch details, and schedules remain
          subject to their original sources. Follow the linked source when you
          need the complete report or the latest mission update.
        </p>

        <h2>Launch schedules</h2>
        <p>
          Windows, statuses, and countdowns can change without notice. Confirm
          critical timing with the launch provider or mission operator.
        </p>

        <h2>Availability</h2>
        <p>
          Data feeds and external services may be delayed or unavailable. The
          site is provided without a guarantee that every transmission will be
          complete or uninterrupted.
        </p>

        <Link className="text-link" href="/">
          Return to the front page →
        </Link>
      </article>
    </main>
  );
}
