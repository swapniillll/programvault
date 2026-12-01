import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProgramVault — Practical programs, instantly",
  description: "A fast, searchable vault for 19 programming practicals. Find a program and copy its code in seconds.",
  applicationName: "ProgramVault",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
