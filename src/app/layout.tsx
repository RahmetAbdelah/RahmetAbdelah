import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rahmet Abdela | Software Engineer",
  description:
    "Professional portfolio of Rahmet Abdela, a Software Engineering student and full-stack developer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
