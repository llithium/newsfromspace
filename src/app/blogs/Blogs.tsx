import { spaceFlightNewsAPI, pageLimit } from "src/lib/variables";
import { fetchArticlesAndBlogs } from "@/lib/fetchArticlesAndBlogs";
import { loadData } from "@/lib/loadData";
import BlogTimeline from "./BlogTimeline";
import EmptyState from "@/components/ui/EmptyState";

export default async function Blogs({ page }: { page: number }) {
  const { data, error } = await loadData(() =>
    fetchArticlesAndBlogs(
      spaceFlightNewsAPI +
        `/blogs/?limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}
      {data?.results.length === 0 ? (
        <EmptyState
          title="The logbook is quiet"
          description="No field notes are available in this window. Read the latest reported articles while the next entry arrives."
          href="/articles"
          action="Browse the latest articles"
        />
      ) : null}
      {data && data.results.length > 0 && (
        <BlogTimeline results={data.results} count={data.count} page={page} />
      )}
    </>
  );
}
