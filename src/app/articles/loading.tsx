const Skeleton = ({ className = "" }: { className?: string }) => (
  <span className={`route-loading__skeleton ${className}`} />
);

export default function ArticlesLoading() {
  return (
    <main
      className="wrap articles-loading"
      aria-busy="true"
      aria-label="Loading articles"
    >
      <div className="page-intro" aria-hidden="true">
        <Skeleton className="articles-loading__kicker" />
        <Skeleton className="articles-loading__title" />
        <Skeleton className="articles-loading__intro-line" />
        <Skeleton className="articles-loading__intro-line articles-loading__intro-line--short" />
      </div>

      <div className="filters" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton className="articles-loading__chip" key={index} />
        ))}
      </div>

      <div className="feat" aria-hidden="true">
        <Skeleton className="articles-loading__featured-image" />
        <div className="lead-meta articles-loading__meta">
          <Skeleton className="articles-loading__kicker" />
          <Skeleton className="articles-loading__feature-title" />
          <Skeleton className="articles-loading__feature-title articles-loading__feature-title--short" />
          <Skeleton className="articles-loading__summary" />
          <Skeleton className="articles-loading__summary articles-loading__summary--short" />
          <Skeleton className="articles-loading__byline" />
        </div>
      </div>

      <div className="agrid" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <div className="item" key={index}>
            <Skeleton className="articles-loading__card-image" />
            <div className="body articles-loading__card-body">
              <Skeleton className="articles-loading__card-title" />
              <Skeleton className="articles-loading__card-title articles-loading__card-title--short" />
              <Skeleton className="articles-loading__card-copy" />
              <Skeleton className="articles-loading__card-byline" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
