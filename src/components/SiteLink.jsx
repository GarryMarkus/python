import Link from "next/link";

export function SiteLink({ prefetch = false, ...props }) {
  return <Link prefetch={prefetch} {...props} />;
}
