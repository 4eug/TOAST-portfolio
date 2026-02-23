import { ProjectCard } from "@/components/molecules";

const projects = [
  {
    title: "Space_",
    description: "A Real Estate Property listing platform",
    href: "/works/space",
    imageSrc: "/images/space.png",
    imageAlt: "Space - Real Estate Property listing platform dashboard",
  },
  {
    title: "HealthyCare",
    description: "Healthcare Telemedicine Mobile App",
    href: "/works/healthcare",
    imageSrc: "/images/healthcare.png",
    imageAlt: "HealthyCare - Healthcare Telemedicine Mobile App",
  },
  {
    title: "Frentec",
    description: "Fintech Investment Portfolio Mobile App",
    href: "/works/frentec",
    imageSrc: "/images/frentec.png",
    imageAlt: "Frentec - Fintech Investment Portfolio Mobile App",
  },
  {
    title: "Ropero",
    description: "E-commerce Website",
    href: "/works/ropero",
    imageSrc: "/images/ropero.png",
    imageAlt: "Ropero - E-commerce Website",
  },
];

export function FeaturedWorkSection() {
  return (
    <section aria-labelledby="featured-work-heading" className="w-full">
      <div className="mx-auto max-w-[900px]">
        <h2
          id="featured-work-heading"
          className="font-bold text-[24px] leading-[1.25] tracking-[-0.48px] text-text-primary lg:text-[30px] lg:tracking-[-0.6px]"
        >
          Featured Work
        </h2>

        {/* Mobile: single column, gap-16 between cards. Tablet: 2-col, gap-4 within group, gap-12 between groups. Desktop: 2-col grid, gap-6, row-gap-8 */}
        <div className="mt-4 flex flex-col gap-12 md:mt-10 lg:mt-10">
          {/* Row 1 */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-4 lg:gap-6">
            <ProjectCard {...projects[0]} />
            <ProjectCard {...projects[1]} />
          </div>
          {/* Row 2 */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-4 lg:gap-6">
            <ProjectCard {...projects[2]} />
            <ProjectCard {...projects[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
