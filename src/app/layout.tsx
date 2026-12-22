import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Hoop | Pathways to healing, stability & opportunity",
  description:
    "Community-rooted mentorship, restorative practices, and opportunity-driven support in King County, Washington.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
