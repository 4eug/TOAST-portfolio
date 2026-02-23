import { Navbar, Footer } from "@/components/organisms";
import { PageTransition } from "@/components/templates/PageTransition";

export interface ArticleLayoutProps {
  children: React.ReactNode;
}

export function ArticleLayout({ children }: ArticleLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <PageTransition className="flex-1">
        <main className="mx-auto w-full max-w-[720px] px-4 py-8 md:px-8">
          <article className="prose-portfolio">{children}</article>
        </main>
      </PageTransition>
      <Footer />
    </div>
  );
}
