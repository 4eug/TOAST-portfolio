"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { Heading, Icon } from "@/components/atoms";
import { fadeUp, stagger, easeOut } from "@/lib/motion";

export function Hero() {
  return (
    <motion.section
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="w-full max-w-[900px]"
      aria-labelledby="hero-heading"
    >
      <div className="flex flex-col items-start gap-5">
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h1" id="hero-heading">
            Hi, I am Sophie
          </Heading>
        </motion.div>

        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h2">
            A Product Designer and A Framer Expert
          </Heading>
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={easeOut}
          className="max-w-[900px] text-[20px] leading-[1.4] text-foreground sm:text-[22px] lg:text-[24px] lg:leading-[1.43]"
        >
          I design clear, intuitive digital products powered by emerging
          technology. I turn ideas into experiences people enjoy using and that
          drive real business results. I design{" "}
          <span className="font-medium underline underline-offset-2">
            web and mobile apps
          </span>
          , build high-quality{" "}
          <span className="font-medium underline underline-offset-2">
            Framer websites
          </span>
          , and create scalable{" "}
          <span className="font-medium underline underline-offset-2">
            design systems
          </span>{" "}
          that keep products consistent as they grow.
        </motion.p>

        <motion.div variants={fadeUp} transition={easeOut}>
          <NextLink
            href="/contact"
            className="inline-flex items-center justify-center gap-1 rounded-full bg-foreground px-6 py-4 text-[16px] font-medium leading-6 text-background transition-opacity hover:opacity-90"
          >
            <Icon name="envelope" size="md" />
            <span className="px-1">Contact Me</span>
          </NextLink>
        </motion.div>
      </div>
    </motion.section>
  );
}
