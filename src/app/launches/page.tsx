import Launches from "./Launches";
import LaunchesSearchResults from "./LaunchesSearchResults";
import LaunchesIntro from "./LaunchesIntro";
import { Metadata } from "next";
import { normalizePage, normalizeSearch } from "@/lib/utils";

export async function generateMetadata(props: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}): Promise<Metadata> {
  const searchParams = await props.searchParams;
  return {
    title:
      (normalizeSearch(searchParams.q) &&
        `${normalizeSearch(searchParams.q)} launch search`) ||
      "Upcoming Launches",
    description:
      "Upcoming launch windows, providers, destinations, and live countdowns.",
    alternates: { canonical: "/launches" },
  };
}

export const maxDuration = 30;

export default async function Page(props: {
  searchParams: Promise<{ page: string; q: string }>;
}) {
  const searchParams = await props.searchParams;
  const page = normalizePage(searchParams.page);
  const q = normalizeSearch(searchParams.q);

  if (q) {
    return (
      <main className="wrap">
        <LaunchesIntro active="upcoming" q={q} />
        <LaunchesSearchResults page={page} search={q} />
      </main>
    );
  }
  return (
    <main className="wrap">
      <LaunchesIntro active="upcoming" />
      <Launches page={page} />
    </main>
  );
}
