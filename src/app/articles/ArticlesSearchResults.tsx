import LocalTime from "@/components/ui/LocalTime";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { fetchArticlesAndBlogs } from "../../lib/fetchArticlesAndBlogs";
import { loadData } from "@/lib/loadData";
import { cleanSummary, withSearchParam } from "@/lib/utils";
import { spaceFlightNewsAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";

export default async function ArticlesSearchResults({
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
          `/articles/?limit=${pageLimit}&offset=${(page - 1) * parseInt(pageLimit)}`,
        search,
      ),
    ),
  );

  return (
    <>
      {error && <div className="dek">{error}</div>}

      {data && data.count !== 0 ? (
        <div className="agrid">
          {data.results.map((article) => (
            <Link
              className="block-link"
              key={article.id}
              href={`/articles/${article.id}`}
            >
              <div className="item">
                <Photo
                  src={article.image_url}
                  caption={article.news_site}
                  decorative
                />
                <div className="body">
                  <h2 className="hl" style={{ fontSize: 21 }}>
                    {article.title}
                  </h2>
                  <div className="sub" style={{ fontSize: 15 }}>
                    {cleanSummary(article.summary)}
                  </div>
                  <div className="byline">
                    <span className="src">{article.news_site}</span>
                    <span>
                      <LocalTime value={article.published_at} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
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
