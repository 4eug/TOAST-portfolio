"use client";

import { motion } from "framer-motion";
import { PortfolioLayout } from "@/components/templates";
import { Heading, Text, Tag } from "@/components/atoms";
import { StatBlock } from "@/components/molecules";
import { fadeUp, stagger, staggerSlow, easeOut } from "@/lib/motion";

const skills = [
  "Product Design",
  "UX Research",
  "Design Systems",
  "Framer",
  "Figma",
  "Prototyping",
  "Mobile Design",
  "Web Design",
  "Interaction Design",
  "Visual Design",
];

const stats = [
  { value: "6+", label: "Years Experience" },
  { value: "40+", label: "Projects Delivered" },
  { value: "15+", label: "Happy Clients" },
];

const experience = [
  {
    role: "Senior Product Designer",
    company: "Freelance",
    period: "2023 – Present",
    description:
      "Leading product design for startups and scale-ups across fintech, healthcare, and e-commerce. Building design systems and high-fidelity Framer websites.",
  },
  {
    role: "Product Designer",
    company: "DesignStudio",
    period: "2021 – 2023",
    description:
      "Designed end-to-end experiences for web and mobile products. Established design processes and component libraries used across teams.",
  },
  {
    role: "UI/UX Designer",
    company: "TechCorp",
    period: "2019 – 2021",
    description:
      "Created user interfaces for enterprise SaaS products. Conducted user research and usability testing to validate design decisions.",
  },
];

export function AboutContent() {
  return (
    <PortfolioLayout>
      <motion.section
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[900px]"
        aria-labelledby="about-heading"
      >
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h1" id="about-heading" className="mb-4">
            About Me
          </Heading>
        </motion.div>

        <motion.div variants={fadeUp} transition={easeOut} className="mb-8">
          <Text variant="body-lg" className="text-muted max-w-2xl">
            I&apos;m Sophie, a product designer passionate about crafting digital
            experiences that are both beautiful and functional. I believe great
            design comes from understanding people deeply and solving their
            problems with clarity.
          </Text>
        </motion.div>

        <motion.div variants={fadeUp} transition={easeOut} className="mb-12">
          <Text className="max-w-2xl leading-relaxed">
            With over six years of experience across industries like fintech,
            healthcare, and e-commerce, I&apos;ve developed a strong foundation
            in user-centered design thinking. I specialize in building scalable
            design systems, creating high-fidelity prototypes, and delivering
            pixel-perfect Framer websites. My approach combines strategic
            thinking with meticulous attention to detail.
          </Text>
        </motion.div>
      </motion.section>

      <motion.section
        variants={staggerSlow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid w-full max-w-[900px] grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {stats.map((stat) => (
          <StatBlock key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </motion.section>

      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        className="w-full max-w-[900px]"
        aria-labelledby="skills-heading"
      >
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h2" id="skills-heading" className="mb-6">
            Skills & Expertise
          </Heading>
        </motion.div>
        <motion.div
          variants={fadeUp}
          transition={easeOut}
          className="flex flex-wrap gap-2"
        >
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        className="w-full max-w-[900px]"
        aria-labelledby="experience-heading"
      >
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h2" id="experience-heading" className="mb-8">
            Experience
          </Heading>
        </motion.div>

        <div className="flex flex-col gap-8">
          {experience.map((exp) => (
            <motion.div
              key={exp.role}
              variants={fadeUp}
              transition={easeOut}
              className="rounded-2xl bg-surface border border-border p-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-3">
                <Heading level="h3">{exp.role}</Heading>
                <Text variant="caption">{exp.period}</Text>
              </div>
              <Text variant="muted" className="mb-2 text-[14px]">
                {exp.company}
              </Text>
              <Text className="text-muted">{exp.description}</Text>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </PortfolioLayout>
  );
}
