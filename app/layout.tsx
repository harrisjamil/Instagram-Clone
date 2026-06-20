import type { Metadata } from "next";
import { Grand_Hotel } from "next/font/google";

import "./globals.css";

const instagramBrand = Grand_Hotel({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instagram-brand",
});

export const metadata: Metadata = {
  title: "Instagram",
  description: "Log into Instagram",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instagramBrand.variable} h-full antialiased`}>
      <head>
        <link
          rel="preload"
          href="/fonts/InstagramSans-Regular.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
