import { fetchPastLaunches } from "../../../lib/fetchPastLaunches";
import { LaunchLibraryAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";
import { loadData } from "@/lib/loadData";
import LaunchRows from "../LaunchRows";
import EmptyState from "@/components/ui/EmptyState";

export default async function PastLaunches({ page }: { page: number }) {
  const { data, error } = await loadData(() =>
    fetchPastLaunches(
      LaunchLibraryAPI +
        `/launch/previous/?mode=detailed&limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}
      {data?.results.length === 0 ? (
        <EmptyState
          title="No completed launches were found"
          description="The archive has no missions in this window. Return to the upcoming manifest."
          href="/launches"
          action="View upcoming launches"
        />
      ) : null}
      {data && data.results.length > 0 ? (
        <LaunchRows results={data.results} mode="past" />
      ) : null}
      {data?.count ? (
        <div className="loadmore">
          <PageButtons count={data.count} page={page} />
        </div>
      ) : null}
    </>
  );
}
