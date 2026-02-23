"use client";

import { motion } from "framer-motion";
import { Heading, Text } from "@/components/atoms";
import { fadeUp, easeOut } from "@/lib/motion";

export interface StatBlockProps {
  value: string;
  label: string;
}

export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-32px" }}
      transition={easeOut}
      className="flex flex-col items-center gap-1 rounded-2xl bg-surface p-6 text-center"
    >
      <Heading level="h2" className="text-[36px] font-bold leading-tight">
        {value}
      </Heading>
      <Text variant="caption">{label}</Text>
    </motion.div>
  );
}
