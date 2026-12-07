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
  title: "EpiLab | Neural epidemic transmission estimation",
  description:
    "Explore EpiLab's reproducible comparison of a neural beta estimator and classical SIR fitting on partially reported synthetic outbreaks.",
  keywords: [
    "epidemic modeling",
    "neural network",
    "SIR model",
    "transmission estimation",
    "reproducible research",
  ],
  authors: [{ name: "CS3346A Group 28" }],
  openGraph: {
    title: "EpiLab neural transmission estimation",
    description:
      "Recovering a hidden epidemic transmission parameter from 21 days of incomplete reports.",
    type: "website",
    siteName: "EpiLab",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
