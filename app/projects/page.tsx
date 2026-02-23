import type { Metadata } from "next";
import { PortfolioLayout } from "@/components/templates";
import { ProjectGrid } from "@/components/organisms";
import { Heading, Text } from "@/components/atoms";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse all projects and case studies by Sophie.",
};

export default function ProjectsPage() {
  return (
    <PortfolioLayout>
      <section className="w-full max-w-[900px]" aria-labelledby="projects-heading">
        <Heading level="h1" id="projects-heading" className="mb-4">
          Projects
        </Heading>
        <Text variant="body-lg" className="text-muted mb-10 max-w-2xl">
          A collection of product design work spanning web applications, mobile apps,
          and design systems across multiple industries.
        </Text>
      </section>
      <ProjectGrid projects={projects} />
    </PortfolioLayout>
  );
}
