import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Database with REST API Demo",
  description: "A beautiful animated component showcasing REST API operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
