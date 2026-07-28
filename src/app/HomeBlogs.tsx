import LocalTime from "@/components/ui/LocalTime";
import { fetchLatestBlogs } from "./HomePage";
import Photo from "@/components/ui/Photo";
import { ArticlesAndBlogs } from "./articles/Articles";
import { loadData } from "@/lib/loadData";

// Renders the 4-up story band beneath the front-page grid.
const HomeBlogs = async () => {
  const { data, error } = await loadData<ArticlesAndBlogs>(fetchLatestBlogs);
  if (error) return <p className="dek">{error}</p>;
  const items = (data?.results || []).slice(0, 4);

  return (
    <>
      {items.map((b, i) => (
        <a
          key={b.id}
          className="block-link cell story"
          href={b.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Photo
            src={b.image_url}
            caption={b.news_site}
            className={i % 2 ? "alt" : undefined}
            decorative
          />
          <h2 className="hl" style={{ fontSize: 19 }}>
            {b.title}
          </h2>
          <div className="byline">
            <span className="src">{b.news_site}</span>
            <span>
              <LocalTime value={b.published_at} />
            </span>
          </div>
        </a>
      ))}
    </>
  );
};

export default HomeBlogs;
