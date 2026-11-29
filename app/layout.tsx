import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shivakumar H — Full-Stack Developer | Cloud & DevOps | AI",
  description:
    "Personal portfolio of Shivakumar H — a Computer Science Engineering student building practical software across Full-Stack, Cloud, and AI.",
  keywords: [
    "Shivakumar H",
    "Full-Stack Developer",
    "Cloud",
    "DevOps",
    "AI",
    "React",
    "FastAPI",
    "Next.js",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: "Shivakumar H" }],
  openGraph: {
    title: "Shivakumar H — Full-Stack Developer | Cloud & DevOps | AI",
    description:
      "Building practical software across Full-Stack, Cloud, and AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#080b12] text-slate-100`}
      >
        {children}
      </body>
    </html>
  );
}
