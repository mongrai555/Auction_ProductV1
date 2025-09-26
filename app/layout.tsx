import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Banner from "../components/Banner";
import AuthProvider from "../components/AuthProvider";
import ThemeToggle from "../components/ThemeToggle";
import { LanguageProvider } from "../lib/language";
import "../styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Auction Platform",
  description: "Online auction platform for bidding on products",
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
        <AuthProvider>
          <LanguageProvider>
            <Banner />
            <main className="min-h-screen bg-gray-50">
              {children}
            </main>
            <ThemeToggle />
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
