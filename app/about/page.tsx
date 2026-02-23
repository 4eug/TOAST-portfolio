import type { Metadata } from "next";
import { AboutContent } from "./about-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Sophie's background, approach to design, and the principles that drive her work.",
};

export default function AboutPage() {
  return <AboutContent />;
}
