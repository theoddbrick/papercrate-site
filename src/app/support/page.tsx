import type { Metadata } from "next";
import SupportClient from "./support-client";

export const metadata: Metadata = {
  title: "Support & FAQ - papercrate | Help Center",
  description:
    "Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, iCloud sync, and privacy.",
  alternates: {
    canonical: "https://papercrate.app/support",
  },
  openGraph: {
    title: "Support & FAQ - papercrate",
    description:
      "Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, and more.",
    url: "https://papercrate.app/support",
  },
  twitter: {
    title: "Support & FAQ - papercrate",
    description:
      "Get help with papercrate. Find answers to frequently asked questions about document scanning, AI features, and more.",
  },
};

export default function SupportPage() {
  return <SupportClient />;
}

