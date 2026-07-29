"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import LinkPending from "./LinkPending";

/**
 * Drop-in <Link> that shows a pending marker while the navigation is in
 * flight. The list routes render on the server on every visit, so without
 * this a click sits with no acknowledgement until the upstream API answers.
 *
 * Use `pendingVariant="corner"` on card/row links, where the marker is
 * absolutely positioned so it cannot reflow the card.
 */
const PendingLink = ({
  children,
  pendingVariant = "inline",
  ...props
}: ComponentProps<typeof Link> & {
  pendingVariant?: "inline" | "corner";
}) => (
  <Link {...props}>
    {children}
    <LinkPending variant={pendingVariant} />
  </Link>
);

export default PendingLink;
