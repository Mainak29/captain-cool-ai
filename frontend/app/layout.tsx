import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Captain Cool AI - IPL Tactical Dashboard",
  description: "AI-powered tactical decisions for IPL matches",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-cricket-dark text-slate-100 selection:bg-cricket-accent selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
