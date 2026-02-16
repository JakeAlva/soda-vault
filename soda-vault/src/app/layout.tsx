import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vault — Private Collection Listings",
  description: "A modern, minimal listing site for private inventory.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
