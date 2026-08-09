import { fetchPastLaunches } from "../../../lib/fetchPastLaunches";
import { LaunchLibraryAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";
import { loadData } from "@/lib/loadData";
import LaunchRows from "../LaunchRows";
import { withSearchParam } from "@/lib/utils";
import EmptyState from "@/components/ui/EmptyState";

export default async function PastLaunchesSearchResults({
  page,
  search,
}: {
  page: number;
  search: string;
}) {
  const { data, error } = await loadData(() =>
    fetchPastLaunches(
      withSearchParam(
        LaunchLibraryAPI +
          `/launch/previous/?mode=detailed&limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
        search,
      ),
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}
      {data && data.count !== 0 ? (
        <LaunchRows results={data.results} mode="past" />
      ) : search ? (
        <EmptyState
          title={`No archived launches match “${search}”`}
          description="Try another provider or return to the complete launch archive."
          href="/launches/past"
          action="Clear the search"
        />
      ) : null}
      {data?.count ? (
        <div className="loadmore">
          <PageButtons count={data.count} search={search || ""} page={page} />
        </div>
      ) : null}
    </>
  );
}
