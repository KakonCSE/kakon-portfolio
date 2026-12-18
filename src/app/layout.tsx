import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL, description, person } from "@/content/site";
import "./globals.css";

const mono = localFont({
  src: [
    { path: "../fonts/JetBrainsMono-Regular.subset.woff2", weight: "400", style: "normal" },
    { path: "../fonts/JetBrainsMono-Medium.subset.woff2", weight: "500", style: "normal" },
    { path: "../fonts/JetBrainsMono-Bold.subset.woff2", weight: "700", style: "normal" },
    { path: "../fonts/JetBrainsMono-Italic.subset.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
});

const title = `${person.name} · ${person.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${person.handle}(${person.manSection})` },
  description,
  applicationName: `${person.handle}(${person.manSection})`,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  keywords: [
    "Kakon Ray",
    "DevOps Engineer",
    "Platform Engineering",
    "Infrastructure as Code",
    "Kubernetes",
    "RKE2",
    "Terraform",
    "Ansible",
    "Network Engineering",
    "BGP",
    "OSPF",
    "FinTech infrastructure",
    "DC/DR",
    "Bangladesh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${person.handle}(${person.manSection})`,
    title,
    description,
    locale: "en_US",
    firstName: "Kakon",
    lastName: "Ray",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${person.handle}(8): ${person.name}, ${person.title}` }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
