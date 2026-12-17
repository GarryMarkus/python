import Link, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type SiteLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
  };

export function SiteLink({ prefetch = false, ...props }: SiteLinkProps) {
  return <Link prefetch={prefetch} {...props} />;
}
