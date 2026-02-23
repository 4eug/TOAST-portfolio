import { SocialLink } from "@/components/molecules";

const socials = [
  { href: "https://x.com", iconSrc: "/icons/x-twitter.svg", label: "X (Twitter)", iconSize: 16 },
  { href: "https://linkedin.com", iconSrc: "/icons/linkedin.svg", label: "LinkedIn", iconSize: 14 },
  { href: "https://apple.com", iconSrc: "/icons/apple-fill.svg", label: "Apple", iconSize: 18 },
  { href: "https://dribbble.com", iconSrc: "/icons/dribbble.svg", label: "Dribbble", iconSize: 18 },
  { href: "https://instagram.com", iconSrc: "/icons/instagram.svg", label: "Instagram", iconSize: 14 },
];

export function FooterBanner() {
  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-[900px] rounded-[20px] bg-bg-primary p-4 md:p-5 lg:p-5"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-0">
        {/* Contact */}
        <div className="flex flex-col justify-between">
          <p className="font-semibold text-base leading-[1.5] text-text-disabled">
            Contact
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <img
              src="/icons/copy.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
              className="shrink-0"
            />
            <span className="font-medium text-lg leading-[1.429] text-text-primary md:text-xl">
              sophiesam@gmail.com
            </span>
          </div>
        </div>

        {/* Socials */}
        <div className="flex flex-col justify-between">
          <p className="font-semibold text-base leading-[1.5] text-text-disabled">
            Socials
          </p>
          <div className="mt-1 flex items-center gap-2.5">
            {socials.map((social) => (
              <SocialLink key={social.label} {...social} />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
