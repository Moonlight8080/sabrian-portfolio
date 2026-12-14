import type { AnchorHTMLAttributes, ReactNode } from "react";
import { getSafeExternalUrl } from "@/lib/security";

interface SafeExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "rel" | "target"> {
  href: string;
  children: ReactNode;
}

export function SafeExternalLink({ href, children, ...rest }: SafeExternalLinkProps) {
  const safeHref = getSafeExternalUrl(href);
  if (!safeHref) {
    return <span {...rest}>{children}</span>;
  }

  const isMailto = safeHref.startsWith("mailto:");
  return (
    <a
      href={safeHref}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      {...rest}
    >
      {children}
    </a>
  );
}
