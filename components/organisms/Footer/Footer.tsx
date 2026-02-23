import { Text } from "@/components/atoms";
import { SocialIcon } from "@/components/molecules";
import { socialLinks } from "@/lib/data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="mx-auto flex max-w-[1156px] flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-8">
        <Text variant="caption">
          &copy; {currentYear} Sophie. All rights reserved.
        </Text>
        <div className="flex items-center gap-2.5">
          {socialLinks.map((link) => (
            <SocialIcon key={link.label} href={link.href} label={link.label} />
          ))}
        </div>
      </div>
    </footer>
  );
}
