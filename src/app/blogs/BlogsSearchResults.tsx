import { spaceFlightNewsAPI, pageLimit } from "src/lib/variables";
import { fetchArticlesAndBlogs } from "@/lib/fetchArticlesAndBlogs";
import { loadData } from "@/lib/loadData";
import BlogTimeline from "./BlogTimeline";
import { withSearchParam } from "@/lib/utils";

export default async function BlogsSearchResults({
  page,
  search,
}: {
  page: number;
  search: string;
}) {
  const { data, error } = await loadData(() =>
    fetchArticlesAndBlogs(
      withSearchParam(
        spaceFlightNewsAPI +
          `/blogs/?limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
        search,
      ),
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}
      {data && data.count !== 0 ? (
        <BlogTimeline
          results={data.results}
          count={data.count}
          page={page}
          search={search || ""}
        />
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
    </>
  );
}
