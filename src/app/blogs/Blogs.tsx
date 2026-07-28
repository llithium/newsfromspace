import { spaceFlightNewsAPI, pageLimit } from "src/lib/variables";
import { fetchArticlesAndBlogs } from "@/lib/fetchArticlesAndBlogs";
import { loadData } from "@/lib/loadData";
import BlogTimeline from "./BlogTimeline";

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
      {data && (
        <BlogTimeline results={data.results} count={data.count} page={page} />
      )}
    </>
  );
}
