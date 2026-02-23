"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { Heading, Text, Icon } from "@/components/atoms";
import { SocialIcon } from "@/components/molecules";
import { fadeUp, stagger, easeOut } from "@/lib/motion";
import { socialLinks } from "@/lib/data";

export function ContactSection() {
  return (
    <motion.section
      id="contact"
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-32px" }}
      className="w-full max-w-[900px] rounded-[20px] bg-surface p-6 md:p-8"
      aria-label="Contact and social links"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <motion.div
          variants={fadeUp}
          transition={easeOut}
          className="flex min-w-0 flex-col gap-3"
        >
          <Text variant="muted">Contact</Text>
          <NextLink
            href="mailto:sophiesam@gmail.com"
            className="inline-flex items-center gap-1.5 text-[20px] font-medium leading-[1.43] text-foreground transition-opacity hover:opacity-80"
          >
            <Icon name="copy" size="md" />
            <span className="break-all sm:break-normal">sophiesam@gmail.com</span>
          </NextLink>
        </motion.div>

        <motion.div
          variants={fadeUp}
          transition={easeOut}
          className="flex flex-col gap-3 md:items-start"
        >
          <Text variant="muted">Socials</Text>
          <div className="flex items-center gap-2.5">
            {socialLinks.map((link) => (
              <SocialIcon key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        variants={fadeUp}
        transition={easeOut}
        className="mt-8 pt-6 border-t border-border"
      >
        <Heading level="h3" className="mb-3">
          Let&apos;s work together
        </Heading>
        <Text className="text-muted mb-4 max-w-lg">
          I&apos;m always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision.
        </Text>
        <NextLink
          href="/contact"
          className="inline-flex items-center justify-center gap-1 rounded-full bg-foreground px-6 py-3 text-[16px] font-medium leading-6 text-background transition-opacity hover:opacity-90"
        >
          <Icon name="envelope" size="sm" />
          <span>Get in Touch</span>
        </NextLink>
      </motion.div>
    </motion.section>
  );
}
