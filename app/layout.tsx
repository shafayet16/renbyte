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
  metadataBase: new URL("https://renbyte.hirasan893.workers.dev"),
  title: "Renbyte",
  description: "Turn your dreams to reality",
  openGraph: {
    title: "Renbyte",
    description: "Turn your dreams to reality",
    url: "https://renbyte.hirasan893.workers.dev",
    siteName: "Renbyte",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Renbyte",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Renbyte",
    description: "Turn your dreams to reality",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}