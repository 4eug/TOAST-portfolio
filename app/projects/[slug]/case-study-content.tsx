"use client";

import { motion } from "framer-motion";
import { CaseStudyLayout } from "@/components/templates";
import { CaseStudyHeader, FeatureSection } from "@/components/organisms";
import { Heading, Text } from "@/components/atoms";
import { ProjectPreview } from "@/components/molecules";
import { fadeUp, easeOut } from "@/lib/motion";
import type { Project } from "@/lib/data";

export function CaseStudyContent({ project }: { project: Project }) {
  return (
    <CaseStudyLayout>
      <CaseStudyHeader
        title={project.title}
        description={project.description}
        industry={project.industry}
        year={project.year}
        tags={project.tags}
      />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={easeOut}
        className="relative h-[280px] w-full max-w-[900px] overflow-hidden rounded-2xl border-[2.5px] border-border bg-surface-elevated md:h-[400px]"
      >
        <ProjectPreview variant={project.variant} />
      </motion.div>

      {project.overview && (
        <FeatureSection
          title="Overview"
          description={project.overview}
          metrics={project.metrics}
        />
      )}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        transition={easeOut}
        className="w-full max-w-[900px]"
      >
        <Heading level="h2" className="mb-4">
          The Challenge
        </Heading>
        <Text className="text-muted leading-relaxed max-w-2xl">
          The main challenge was creating an experience that felt intuitive to
          first-time users while providing the depth and flexibility that power
          users demand. We needed to balance simplicity with sophistication,
          ensuring that every interaction felt purposeful and every screen
          communicated clearly.
        </Text>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        transition={easeOut}
        className="w-full max-w-[900px]"
      >
        <Heading level="h2" className="mb-4">
          The Approach
        </Heading>
        <Text className="text-muted leading-relaxed max-w-2xl">
          Starting with extensive user research and competitive analysis, I
          mapped out key user journeys and identified pain points. From there,
          I built a comprehensive design system from the ground up — defining
          typography scales, color tokens, spacing systems, and component
          libraries that ensured consistency across every touchpoint.
        </Text>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        transition={easeOut}
        className="w-full max-w-[900px]"
      >
        <Heading level="h2" className="mb-4">
          The Outcome
        </Heading>
        <Text className="text-muted leading-relaxed max-w-2xl">
          The redesigned product launched to overwhelmingly positive feedback.
          Key metrics improved significantly across the board, validating the
          research-driven design approach. The design system continues to serve
          as a foundation for new features and products.
        </Text>
      </motion.section>
    </CaseStudyLayout>
  );
}
