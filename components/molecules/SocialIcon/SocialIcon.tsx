import NextLink from "next/link";

export interface SocialIconProps {
  href: string;
  label: string;
}

export function SocialIcon({ href, label }: SocialIconProps) {
  return (
    <NextLink
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-elevated text-[10px] font-semibold text-foreground transition-colors hover:bg-border"
    >
      {label.slice(0, 2)}
    </NextLink>
  );
}
