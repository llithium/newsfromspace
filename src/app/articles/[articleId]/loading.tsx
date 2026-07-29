const Skeleton = ({ className = "" }: { className?: string }) => (
  <span className={`route-loading__skeleton ${className}`} />
);

export default function ArticleLoading() {
  return (
    <main
      className="wrap article-loading"
      aria-busy="true"
      aria-label="Loading article"
    >
      <div className="crumb" aria-hidden="true">
        <Skeleton className="article-loading__crumb" />
      </div>

      <article className="article" aria-hidden="true">
        <div className="head article-loading__head">
          <Skeleton className="article-loading__kicker" />
          <Skeleton className="article-loading__title" />
          <Skeleton className="article-loading__title article-loading__title--short" />
          <Skeleton className="article-loading__standfirst" />
          <Skeleton className="article-loading__standfirst article-loading__standfirst--short" />
          <Skeleton className="article-loading__meta" />
        </div>
      </article>

      <Skeleton className="article-loading__hero" />

      <div className="article-loading__prose" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton
            className={
              index === 4
                ? "article-loading__prose-line article-loading__prose-line--short"
                : "article-loading__prose-line"
            }
            key={index}
          />
        ))}
      </div>
    </main>
  );
}
