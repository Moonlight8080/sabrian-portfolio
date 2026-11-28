import type { AnchorHTMLAttributes, ReactNode } from "react";
import { safeExternalUrl } from "@/lib/security";

interface ExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel"> {
  href: string;
  children: ReactNode;
}

export function ExternalLink({
  href,
  children,
  ...rest
}: ExternalLinkProps) {
  const validatedHref = safeExternalUrl(href);

  return (
    <a
      href={validatedHref}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}
