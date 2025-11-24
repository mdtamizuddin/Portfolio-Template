import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codewithtamiz.example"),
  title: {
    default: 'Code With "Tamiz"',
    template: "%s | Code With Tamiz",
  },
  description: "Code With Tamiz is a developer personal portfolio website.",
  keywords: ["Next.js", "Portfolio", "Developer", "TypeScript", "TailwindCSS"],
  openGraph: {
    title: 'Code With "Tamiz"',
    description: "Developer portfolio and blog.",
    url: "https://codewithtamiz.example",
    siteName: "Code With Tamiz",
    images: [{ url: "/next.svg" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-4">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
