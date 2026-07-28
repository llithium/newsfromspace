import PastLaunches from "./PastLaunches";
import PastLaunchesSearchResults from "./PastLaunchesSearchResults";
import LaunchesIntro from "../LaunchesIntro";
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
      "Past Launches",
    description:
      "Recent launch results and mission outcomes from around the world.",
    alternates: { canonical: "/launches/past" },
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
        <LaunchesIntro active="past" q={q} />
        <PastLaunchesSearchResults page={page} search={q} />
      </main>
    );
  }
  return (
    <main className="wrap">
      <LaunchesIntro active="past" />
      <PastLaunches page={page} />
    </main>
  );
}
