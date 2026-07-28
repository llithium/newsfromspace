import { fetchPastLaunches } from "../../../lib/fetchPastLaunches";
import { LaunchLibraryAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";
import { loadData } from "@/lib/loadData";
import LaunchRows from "../LaunchRows";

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
      {data && <LaunchRows results={data.results} mode="past" />}
      {data?.count ? (
        <div className="loadmore">
          <PageButtons count={data.count} page={page} />
        </div>
      ) : null}
    </>
  );
}
