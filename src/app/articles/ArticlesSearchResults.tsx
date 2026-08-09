import LocalTime from "@/components/ui/LocalTime";
import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { fetchArticlesAndBlogs } from "../../lib/fetchArticlesAndBlogs";
import { loadData } from "@/lib/loadData";
import { cleanSummary, withSearchParam } from "@/lib/utils";
import { spaceFlightNewsAPI, pageLimit } from "src/lib/variables";
import PageButtons from "src/components/ui/PageButtons";
import EmptyState from "@/components/ui/EmptyState";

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
                  <h2 className="hl hl-md">{article.title}</h2>
                  <div className="sub sub-sm">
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
      ) : search ? (
        <EmptyState
          title={`No articles match “${search}”`}
          description="Try another source or return to the full dispatch feed."
          href="/articles"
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
