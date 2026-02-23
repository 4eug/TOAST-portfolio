"use client";

import { motion } from "framer-motion";
import { PortfolioLayout } from "@/components/templates";
import { Heading, Text, Icon } from "@/components/atoms";
import { FormField, SocialIcon } from "@/components/molecules";
import { fadeUp, stagger, easeOut } from "@/lib/motion";
import { socialLinks } from "@/lib/data";

export function ContactContent() {
  return (
    <PortfolioLayout>
      <motion.section
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[900px]"
        aria-labelledby="contact-heading"
      >
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h1" id="contact-heading" className="mb-4">
            Get in Touch
          </Heading>
        </motion.div>
        <motion.div variants={fadeUp} transition={easeOut} className="mb-10">
          <Text variant="body-lg" className="text-muted max-w-2xl">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </Text>
        </motion.div>
      </motion.section>

      <div className="grid w-full max-w-[900px] gap-10 md:grid-cols-[1fr_320px]">
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          aria-label="Contact form"
        >
          <motion.form
            variants={fadeUp}
            transition={easeOut}
            className="flex flex-col gap-5 rounded-2xl bg-surface border border-border p-6 md:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Name"
                name="name"
                placeholder="Your name"
                required
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>
            <FormField
              label="Subject"
              name="subject"
              placeholder="What's this about?"
            />
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="message"
                className="block text-[14px] font-medium leading-5 text-foreground"
              >
                Message
                <span className="ml-0.5 text-error" aria-hidden="true">
                  *
                </span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-[16px] leading-6 text-foreground placeholder:text-muted-light outline-none transition-colors focus:border-foreground resize-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 self-start rounded-full bg-foreground px-6 py-3 text-[16px] font-medium leading-6 text-background transition-opacity hover:opacity-90"
            >
              <Icon name="envelope" size="sm" />
              <span>Send Message</span>
            </button>
          </motion.form>
        </motion.section>

        <motion.aside
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <motion.div
            variants={fadeUp}
            transition={easeOut}
            className="rounded-2xl bg-surface border border-border p-6"
          >
            <Text variant="muted" className="mb-3">
              Email
            </Text>
            <a
              href="mailto:sophiesam@gmail.com"
              className="inline-flex items-center gap-1.5 text-[16px] font-medium text-foreground transition-opacity hover:opacity-80"
            >
              <Icon name="copy" size="sm" />
              <span>sophiesam@gmail.com</span>
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={easeOut}
            className="rounded-2xl bg-surface border border-border p-6"
          >
            <Text variant="muted" className="mb-3">
              Socials
            </Text>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((link) => (
                <SocialIcon
                  key={link.label}
                  href={link.href}
                  label={link.label}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={easeOut}
            className="rounded-2xl bg-surface border border-border p-6"
          >
            <Text variant="muted" className="mb-3">
              Availability
            </Text>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success" />
              <Text className="text-[14px]">
                Available for new projects
              </Text>
            </div>
          </motion.div>
        </motion.aside>
      </div>
    </PortfolioLayout>
  );
}
