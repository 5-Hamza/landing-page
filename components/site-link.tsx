import Link from "next/link";
import type { ReactNode } from "react";

type SiteLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/**
 * Lien interne Next.js.
 * `prefetch="navigation"` existe dans Next 16.5.2 : précharge jusqu’à la résolution
 * de `navigation()`. Sans Partial Prefetching, le comportement est le même que `true`.
 */
export function SiteLink({ href, className, children, onClick }: SiteLinkProps) {
  return (
    <Link href={href} prefetch="navigation" className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
