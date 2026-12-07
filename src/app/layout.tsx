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
  title: "Amrutha Kommina | Full Stack Developer",
  description:
    "Portfolio of Amrutha Kommina — B.Tech Electrical Engineering student at IIT Ropar, Full Stack Developer specializing in React, Next.js, Node.js, and MongoDB. Open to software internships.",
  keywords: [
    "Amrutha Kommina",
    "Full Stack Developer",
    "IIT Ropar",
    "React",
    "Next.js",
    "Portfolio",
    "Software Intern",
  ],
  authors: [{ name: "Amrutha Kommina" }],
  openGraph: {
    title: "Amrutha Kommina | Full Stack Developer",
    description:
      "B.Tech EE @ IIT Ropar | Full Stack Developer | Building impactful web applications",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#0a0a0f] text-zinc-100`}
      >
        {children}
      </body>
    </html>
  );
}
