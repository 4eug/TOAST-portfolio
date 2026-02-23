import { Navbar, Footer } from "@/components/organisms";
import { PageTransition } from "@/components/templates/PageTransition";

export interface PortfolioLayoutProps {
  children: React.ReactNode;
}

export function PortfolioLayout({ children }: PortfolioLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <PageTransition className="flex-1">
        <main className="mx-auto flex w-full max-w-[1156px] flex-col items-center gap-10 px-4 py-8 md:px-8 lg:px-16">
          {children}
        </main>
      </PageTransition>
      <Footer />
    </div>
  );
}
