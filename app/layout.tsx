import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ScrollProgress } from "@/components/ui/scroll-progress";
import { SmoothCursor } from "@/components/ui/smooth-cursor"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Modern ERP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <div className="cursor-none">
          <SmoothCursor />
        </div>
        <nav className="sticky top-0 z-10 flex justify-around items-center py-5 bg-black/40 backdrop-blur-sm">
          <div>
            <p className="text-white font-bold text-2xl">SadraERP</p>
          </div>
          <ul className="flex gap-10">
            <li className="text-white cursor-pointer hover:text-gray-300 transition">Blog</li>
            <li className="text-white cursor-pointer hover:text-gray-300 transition">Contacts</li>
            <li className="text-white cursor-pointer hover:text-gray-300 transition">About</li>
            <li className="text-white cursor-pointer hover:text-gray-300 transition">Home</li>
          </ul>
          <div className="flex gap-5">
            <button className="text-white cursor-pointer border px-5 py-1 rounded-2xl transition hover:bg-white hover:text-black">SignUp</button>
            <button className="text-white cursor-pointer border px-5 py-1 rounded-2xl transition hover:bg-white hover:text-black">Login</button>
            {/* <AnimatedThemeTogglerDemo /> */}
          </div>
        </nav>
        <ScrollProgress className="top-18.5" />
        {children}
      </body>
    </html>
  );
}
