"use client";

import { motion } from "framer-motion";
import { Heading } from "@/components/atoms";
import { ProjectThumbnail } from "@/components/molecules";
import { fadeUp, easeOut } from "@/lib/motion";
import type { Project } from "@/lib/data";

export interface ProjectGridProps {
  title?: string;
  projects: Project[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export function ProjectGrid({ title, projects }: ProjectGridProps) {
  return (
    <section
      className="w-full max-w-[900px]"
      aria-labelledby={title ? "project-grid-heading" : undefined}
    >
      {title && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={easeOut}
        >
          <Heading
            level="h2"
            id="project-grid-heading"
            className="mb-8 text-[30px] font-bold leading-[1.25] tracking-[-0.02em]"
          >
            {title}
          </Heading>
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2"
      >
        {projects.map((project) => (
          <ProjectThumbnail
            key={project.slug}
            title={project.title}
            description={project.description}
            href={`/projects/${project.slug}`}
            variant={project.variant}
          />
        ))}
      </motion.div>
    </section>
  );
}
