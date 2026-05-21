import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RafTask",
  description: "Personal freelance work, billing, and income workspace."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
