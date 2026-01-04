// app/layout.tsx
import { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CursorEffect from "@/components/cursor-effect";
import { Analytics } from "@vercel/analytics/react"; // correct for Next.js 16

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata = {
  title: "Portfolio | Alexa Oviedo",
  description: "Professional portfolio showcasing projects, skills, and experiences",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/logo.png", media: "(prefers-color-scheme: light)" },
      { url: "/logo.png", media: "(prefers-color-scheme: dark)" },
      { url: "/logo.png", type: "image/svg+xml" },
    ],
    apple: "/logo.png",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${geist.className} ${geistMono.className}`}>
      <body className="font-sans antialiased">
        <CursorEffect />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
