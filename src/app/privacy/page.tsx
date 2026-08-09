import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How News From Space handles site and visitor data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="wrap">
      <article className="legal-page">
        <div className="kicker">Site information</div>
        <h1>Privacy</h1>
        <p className="legal-page__lede">
          News From Space is a public news reader. It does not offer user
          accounts or ask visitors to submit personal information.
        </p>

        <h2>Local preferences</h2>
        <p>
          Your selected color theme may be stored in your browser so the site
          can remember it on a later visit. That preference stays on your
          device.
        </p>

        <h2>External sources</h2>
        <p>
          The site displays reporting and launch information from third party
          data services. Following a source, webcast, or article link takes you
          to another service with its own privacy practices.
        </p>

        <h2>Operational data</h2>
        <p>
          The hosting provider may process standard technical logs needed to
          deliver and protect the site. News From Space does not sell visitor
          information.
        </p>

        <Link className="text-link" href="/">
          Return to the front page →
        </Link>
      </article>
    </main>
  );
}
