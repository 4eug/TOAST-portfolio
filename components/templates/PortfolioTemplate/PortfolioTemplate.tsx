import {
  Header,
  HeroSection,
  FeaturedWorkSection,
  FooterBanner,
} from "@/components/organisms";

export function PortfolioTemplate() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-bg-primary">
      <div className="flex w-full flex-col items-center gap-4 px-4 py-4 md:gap-10 md:px-6 md:py-6 lg:gap-10 lg:px-[128px] lg:py-8">
        <Header />
        <HeroSection />
        <FeaturedWorkSection />
        <FooterBanner />
      </div>
    </div>
  );
}
