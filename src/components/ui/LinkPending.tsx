"use client";
import { useLinkStatus } from "next/link";

/**
 * Pending marker for a client-side navigation. Must be rendered inside a
 * <Link> subtree — useLinkStatus reads the status of its nearest Link parent.
 * Rendered by PendingLink, which is what call sites should use.
 */
const LinkPending = ({
  variant = "inline",
}: {
  variant?: "inline" | "corner";
}) => {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span className={`link-pending link-pending--${variant}`} role="status">
      <span className="link-pending__ring" aria-hidden="true" />
      <span className="link-pending__label">Loading…</span>
    </span>
  );
};

export default LinkPending;
