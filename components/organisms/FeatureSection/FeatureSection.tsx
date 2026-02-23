"use client";

import { motion } from "framer-motion";
import { Heading, Text } from "@/components/atoms";
import { StatBlock } from "@/components/molecules";
import { fadeUp, stagger, easeOut } from "@/lib/motion";

export interface FeatureSectionProps {
  title: string;
  description: string;
  metrics?: { label: string; value: string }[];
  children?: React.ReactNode;
}

export function FeatureSection({
  title,
  description,
  metrics,
  children,
}: FeatureSectionProps) {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      className="w-full max-w-[900px]"
    >
      <motion.div variants={fadeUp} transition={easeOut} className="mb-6">
        <Heading level="h2" className="mb-3">
          {title}
        </Heading>
        <Text variant="body-lg" className="text-muted">
          {description}
        </Text>
      </motion.div>

      {metrics && metrics.length > 0 && (
        <motion.div
          variants={stagger}
          className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {metrics.map((metric) => (
            <StatBlock
              key={metric.label}
              value={metric.value}
              label={metric.label}
            />
          ))}
        </motion.div>
      )}

      {children && (
        <motion.div variants={fadeUp} transition={easeOut}>
          {children}
        </motion.div>
      )}
    </motion.section>
  );
}
