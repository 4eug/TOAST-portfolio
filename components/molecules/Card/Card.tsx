"use client";

import { motion } from "framer-motion";
import { hoverLift, tapScale, fadeUp, easeOut } from "@/lib/motion";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function Card({
  children,
  className = "",
  interactive = false,
}: CardProps) {
  if (interactive) {
    return (
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-64px" }}
        transition={easeOut}
        whileHover={hoverLift}
        whileTap={tapScale}
        className={`rounded-2xl bg-surface border border-border overflow-hidden ${className}`.trim()}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      transition={easeOut}
      className={`rounded-2xl bg-surface border border-border overflow-hidden ${className}`.trim()}
    >
      {children}
    </motion.div>
  );
}
