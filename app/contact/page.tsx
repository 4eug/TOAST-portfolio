import type { Metadata } from "next";
import { ContactContent } from "./contact-content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch to discuss new projects, creative ideas, or collaboration opportunities.",
};

export default function ContactPage() {
  return <ContactContent />;
}
