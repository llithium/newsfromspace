import { fetchUpcomingLaunches } from "../../lib/fetchUpcomingLaunches";
import { LaunchLibraryAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";
import { loadData } from "@/lib/loadData";
import LaunchRows from "./LaunchRows";
import { withSearchParam } from "@/lib/utils";

export default async function LaunchesSearchResults({
  page,
  search,
}: {
  page: number;
  search: string;
}) {
  const { data, error } = await loadData(() =>
    fetchUpcomingLaunches(
      withSearchParam(
        LaunchLibraryAPI +
          `/launch/upcoming/?mode=detailed&limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
        search,
      ),
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}
      {data && data.count !== 0 ? (
        <LaunchRows results={data.results} mode="upcoming" />
      ) : (
        search && (
          <div className="page-intro" style={{ borderBottom: "none" }}>
            <h2 className="hl" style={{ fontSize: 28 }}>
              No results found for:{" "}
              <span style={{ color: "var(--accent-ink)" }}>{search}</span>
            </h2>
          </div>
        )
      )}
      {data?.count ? (
        <div className="loadmore">
          <PageButtons count={data.count} search={search || ""} page={page} />
        </div>
      ) : null}
    </>
  );
}
