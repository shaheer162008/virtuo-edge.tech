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
  title: "Virtuo Edge - Web Development & AI Automation Solutions",
  description: "Professional web development, AI automation, branding, and digital solutions. Transform your business with cutting-edge technology.",
  keywords: ["web development", "AI automation", "branding", "digital solutions", "nextjs", "react"],
  authors: [{ name: "Virtuo Edge" }],
  creator: "Virtuo Edge",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://virtuoedge.tech",
    siteName: "Virtuo Edge",
    title: "Virtuo Edge - Web Development & AI Automation",
    description: "Professional web development, AI automation, branding, and digital solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
