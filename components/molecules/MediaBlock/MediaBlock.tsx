"use client";

import { motion } from "framer-motion";
import { Image } from "@/components/atoms";
import { Text } from "@/components/atoms";
import { fadeUp, easeOut } from "@/lib/motion";

export interface MediaBlockProps {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: "video" | "square" | "wide";
  priority?: boolean;
}

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[21/9]",
} as const;

export function MediaBlock({
  src,
  alt,
  caption,
  aspectRatio = "video",
  priority = false,
}: MediaBlockProps) {
  return (
    <motion.figure
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-64px" }}
      transition={easeOut}
      className="flex flex-col gap-3"
    >
      <div
        className={`relative overflow-hidden rounded-2xl bg-surface-elevated ${aspectClasses[aspectRatio]}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          rounded="2xl"
          className="object-cover"
          priority={priority}
        />
      </div>
      {caption && (
        <figcaption>
          <Text variant="caption" className="text-center">
            {caption}
          </Text>
        </figcaption>
      )}
    </motion.figure>
  );
}
