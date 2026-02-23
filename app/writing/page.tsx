import type { Metadata } from "next";
import { WritingContent } from "./writing-content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Thoughts on design systems, interaction design, and the craft of building digital products.",
};

export default function WritingPage() {
  return <WritingContent />;
}
