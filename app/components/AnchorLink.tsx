"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type AnchorLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: `#${string}`;
};

/**
 * Anchor link that scrolls smoothly to an in-page section on every click,
 * even when the URL hash already matches the target.
 */
export default function AnchorLink({
  href,
  onClick,
  children,
  ...props
}: AnchorLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    const target = document.getElementById(href.slice(1));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
