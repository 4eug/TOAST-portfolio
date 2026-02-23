"use client";

import { motion } from "framer-motion";
import NextLink from "next/link";
import { PortfolioLayout } from "@/components/templates";
import { Heading, Text, Tag, Icon } from "@/components/atoms";
import { fadeUp, stagger, easeOut } from "@/lib/motion";
import { writingPosts } from "@/lib/data";

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function WritingContent() {
  return (
    <PortfolioLayout>
      <motion.section
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[900px]"
        aria-labelledby="writing-heading"
      >
        <motion.div variants={fadeUp} transition={easeOut}>
          <Heading level="h1" id="writing-heading" className="mb-4">
            Writing
          </Heading>
        </motion.div>
        <motion.div variants={fadeUp} transition={easeOut} className="mb-10">
          <Text variant="body-lg" className="text-muted max-w-2xl">
            Thoughts on design systems, interaction design, and the craft of
            building digital products.
          </Text>
        </motion.div>
      </motion.section>

      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex w-full max-w-[900px] flex-col gap-6"
      >
        {writingPosts.map((post) => (
          <motion.article
            key={post.slug}
            variants={fadeUp}
            transition={easeOut}
            className="group rounded-2xl bg-surface border border-border p-6 transition-colors hover:border-border-strong"
          >
            <NextLink href={`/writing/${post.slug}`} className="block">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-[14px] text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                  <span aria-hidden="true">&middot;</span>
                  <span>{post.readTime}</span>
                </div>

                <Heading
                  level="h3"
                  className="group-hover:underline group-hover:underline-offset-2"
                >
                  {post.title}
                </Heading>

                <Text className="text-muted">{post.excerpt}</Text>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[14px] font-medium text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                    Read
                    <Icon name="arrow-right" size="sm" />
                  </span>
                </div>
              </div>
            </NextLink>
          </motion.article>
        ))}
      </motion.section>
    </PortfolioLayout>
  );
}
