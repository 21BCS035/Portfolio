import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arpit Yadav",
  description:
    "Portfolio of Arpit Yadav specializing in React, Next.js,Node.js,Express.js,MongoDB and modern web technologies. 1 year of experience building scalable web applications.",
  generator: "v0.dev",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Web Development",
  ],
  authors: [{ name: "Arpit Yadav" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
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
