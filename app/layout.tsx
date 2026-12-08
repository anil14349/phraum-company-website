import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Phraum IT Consulting LLP | Software Solutions & IT Consulting",
  description: "Innovative software solutions for healthcare, advertising, and education. Healthcare automation, AdsAndChats platform, and coaching applications powered by cutting-edge technology.",
  keywords: "software solutions, healthcare automation, advertising platform, coaching app, IT consulting, clinic management, whatsapp automation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
