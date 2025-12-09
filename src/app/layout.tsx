import type { Metadata } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import "./globals.css";
import WrapperApp from "@/provider/WrapperApp";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif
const fontSerif = Lora({
  variable: "--font-serif",
  subsets: ["latin"],

});
export const metadata: Metadata = {
  title: "Admin Panel - Coptic Surabaya",
  description: "Dashboard untuk mengelola data aplikasi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fontSerif.variable} antialiased`}
      >
        <WrapperApp>

          {children}
        </WrapperApp>
      </body>
    </html>
  );
}
