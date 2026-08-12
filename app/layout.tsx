import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stability3000.com"),
  title: "Stability 3000 | Growth needs a stable background",
  description:
    "A long-term technoutopian project for preserving nature as the stable background system that makes human growth possible.",
  openGraph: {
    title: "Stability 3000",
    description: "Growth needs a stable background.",
    url: "https://stability3000.com",
    siteName: "Stability 3000",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Stability 3000",
    description: "Growth needs a stable background."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
