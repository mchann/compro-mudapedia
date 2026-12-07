import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { PageTransitionProvider } from "@/components/PageTransitionProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mudapedia Digital Indonesia",
  description:
    "Mudapedia Digital Indonesia helps businesses build reliable, fast, and scalable websites, applications, and digital systems.",
  icons: {
    icon: "/logo-mudapedia.webp",
    shortcut: "/logo-mudapedia.webp",
    apple: "/logo-mudapedia.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}
