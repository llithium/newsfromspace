import fetchLaunch from "../../../lib/fetchLaunch";
import { loadData } from "@/lib/loadData";
import { Metadata } from "next";
import { Result } from "../../articles/Articles";
import { spaceFlightNewsAPI, LaunchLibraryAPI } from "src/lib/variables";
import LaunchInformationPage, { Launch } from "./Launch";
import { fetchJson } from "@/lib/api";

export async function generateMetadata(props: {
  params: Promise<{ launchId: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  // read route params
  const launchId = params.launchId;

  // fetch data
  const launch = await fetchJson<Launch>(
    LaunchLibraryAPI + `/launch/${encodeURIComponent(launchId)}`,
    { label: "Launch metadata request", revalidate: 60 },
  ).catch(() => undefined);

  return {
    title: launch?.name || "Launch",
    description: launch?.mission?.description || launch?.status?.description,
    alternates: { canonical: `/launches/${launchId}` },
    openGraph: launch
      ? {
          title: launch.name,
          description:
            launch.mission?.description || launch.status?.description,
          images: launch.image ? [{ url: launch.image }] : undefined,
        }
      : undefined,
  };
}

export default async function Page(props: {
  params: Promise<{ launchId: string }>;
}) {
  const params = await props.params;

  async function fetchRelated(launchId: string) {
    return fetchJson<RelatedArticles>(
      spaceFlightNewsAPI + `/articles/?launch=${launchId}`,
      { label: "Related launch articles request", revalidate: 300 },
    ).catch(() => ({ count: 0, next: null, previous: null, results: [] }));
  }

  const [{ data, error }, relatedData] = await Promise.all([
    loadData(() => fetchLaunch(params.launchId, LaunchLibraryAPI)),
    fetchRelated(params.launchId),
  ]);

  return (
    <LaunchInformationPage
      data={data ?? null}
      error={error}
      relatedData={relatedData}
    />
  );
}
export interface RelatedArticles {
  count: number;
  next: null;
  previous: null;
  results: Result[];
}
