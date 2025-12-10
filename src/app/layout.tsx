import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const appName = "papercrate";
const tagline = "AI document scanner with on-device privacy";
const description =
  "Scan, organize, and search your documents with on-device AI. Powered by Apple Intelligence — your data stays private.";

export const metadata: Metadata = {
  title: `${appName} | ${tagline}`,
  description,
  metadataBase: new URL("https://papercrate.app"),
  openGraph: {
    title: `${appName} | ${tagline}`,
    description,
    url: "https://papercrate.app",
    siteName: appName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} | ${tagline}`,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
