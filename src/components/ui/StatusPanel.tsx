import type { ReactNode } from "react";

export default function StatusPanel({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="status-panel" aria-labelledby="status-panel-title">
      <div className="status-panel__signal" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="kicker">{kicker}</div>
      <h1 id="status-panel-title">{title}</h1>
      <p>{description}</p>
      {children ? (
        <div className="status-panel__actions">{children}</div>
      ) : null}
    </section>
  );
}
