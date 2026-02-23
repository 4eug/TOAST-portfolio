import { PortfolioLayout } from "@/components/templates";
import { Heading, Text, Link } from "@/components/atoms";

export default function NotFound() {
  return (
    <PortfolioLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-20 text-center">
        <Heading level="h1">404</Heading>
        <Text variant="body-lg" className="text-muted">
          The page you&apos;re looking for doesn&apos;t exist.
        </Text>
        <Link href="/" className="mt-4 rounded-full bg-foreground px-6 py-3 text-background">
          Go Home
        </Link>
      </section>
    </PortfolioLayout>
  );
}
