"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { Heading, Text, Icon, Tag } from "@/components/atoms";
import { fadeUp, stagger, easeOut } from "@/lib/motion";

export interface CaseStudyHeaderProps {
  title: string;
  description: string;
  industry: string;
  year: string;
  tags: string[];
}

export function CaseStudyHeader({
  title,
  description,
  industry,
  year,
  tags,
}: CaseStudyHeaderProps) {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[900px]"
      aria-labelledby="case-study-heading"
    >
      <motion.div variants={fadeUp} transition={easeOut} className="mb-6">
        <NextLink
          href="/projects"
          className="inline-flex items-center gap-1 text-[14px] font-medium text-muted transition-opacity hover:opacity-80"
        >
          <Icon name="arrow-left" size="sm" />
          <span>Back to Projects</span>
        </NextLink>
      </motion.div>

      <motion.div variants={fadeUp} transition={easeOut}>
        <Heading level="h1" id="case-study-heading" className="mb-4">
          {title}
        </Heading>
      </motion.div>

      <motion.div variants={fadeUp} transition={easeOut} className="mb-6">
        <Text variant="body-lg" className="text-muted">
          {description}
        </Text>
      </motion.div>

      <motion.div
        variants={fadeUp}
        transition={easeOut}
        className="flex flex-wrap items-center gap-3"
      >
        <Tag variant="accent">{industry}</Tag>
        <Tag>{year}</Tag>
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </motion.div>
    </motion.section>
  );
}
