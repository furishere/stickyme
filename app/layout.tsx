import type { Metadata } from "next";
import { Inter, Kalam } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight : ["400", "700"]
});

export const metadata: Metadata = {
  title: "stickyme",
  description: "A digital wall for your thoughts. Create sticky notes, write whatever you want, and place them anywhere on your screen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${kalam.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      {children}</body>
    </html>
  );
}
