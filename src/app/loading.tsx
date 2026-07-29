export default function Loading() {
  return (
    <main
      className="wrap route-loading"
      aria-busy="true"
      aria-label="Loading page"
    >
      <div className="route-loading__grid" aria-hidden="true">
        <div className="route-loading__lead">
          <span className="route-loading__skeleton route-loading__image" />
          <span className="route-loading__skeleton route-loading__kicker" />
          <span className="route-loading__skeleton route-loading__headline" />
          <span className="route-loading__skeleton route-loading__headline route-loading__headline--short" />
        </div>
        <div className="route-loading__side">
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="route-loading__story" key={index}>
              <span className="route-loading__skeleton route-loading__thumb" />
              <span className="route-loading__skeleton route-loading__line" />
              <span className="route-loading__skeleton route-loading__line route-loading__line--short" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
