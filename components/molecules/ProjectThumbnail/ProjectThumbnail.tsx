"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { Heading, Text, Icon } from "@/components/atoms";
import { hoverLift, tapScale, fadeUp, easeOut } from "@/lib/motion";
import { ProjectPreview } from "./ProjectPreview";
import type { ProjectVariant } from "@/lib/data";

export interface ProjectThumbnailProps {
  title: string;
  description: string;
  href: string;
  variant: ProjectVariant;
}

export function ProjectThumbnail({
  title,
  description,
  href,
  variant,
}: ProjectThumbnailProps) {
  return (
    <motion.article
      variants={fadeUp}
      transition={easeOut}
      whileHover={hoverLift}
      whileTap={tapScale}
      className="group flex flex-col gap-6"
    >
      <div className="relative h-[220px] overflow-hidden rounded-2xl border-[2.5px] border-border bg-surface-elevated md:h-[280px]">
        <ProjectPreview variant={variant} />
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between gap-4">
          <Heading level="h3">{title}</Heading>
          <NextLink
            href={href}
            className="inline-flex shrink-0 items-center gap-1 text-[16px] font-medium leading-6 text-foreground transition-opacity hover:opacity-80"
          >
            <span>View</span>
            <Icon name="arrow-right" size="sm" />
          </NextLink>
        </div>
        <Text variant="caption" className="text-[20px] leading-[1.43] text-muted">
          {description}
        </Text>
      </div>
    </motion.article>
  );
}
