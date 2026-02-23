export interface SocialLinkProps {
  href: string;
  iconSrc: string;
  label: string;
  iconSize?: number;
}

export function SocialLink({
  href,
  iconSrc,
  label,
  iconSize = 18,
}: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-full bg-bg-secondary transition-opacity hover:opacity-80"
    >
      <img
        src={iconSrc}
        alt=""
        width={iconSize}
        height={iconSize}
        aria-hidden="true"
      />
    </a>
  );
}
