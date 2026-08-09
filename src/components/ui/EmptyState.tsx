import Link from "next/link";

export default function EmptyState({
  title,
  description,
  href,
  action,
}: {
  title: string;
  description: string;
  href: string;
  action: string;
}) {
  return (
    <section className="empty-state">
      <div className="empty-state__orbit" aria-hidden="true">
        <span />
      </div>
      <div>
        <div className="kicker">No signal found</div>
        <h2>{title}</h2>
        <p>{description}</p>
        <Link className="text-link" href={href}>
          {action} →
        </Link>
      </div>
    </section>
  );
}
