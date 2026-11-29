import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Question Paper Analysis System Using Discrete Mathematical Concepts",
  description: "Discrete Mathematics Course Project - Sets, Relations, Functions, and Counting Analysis Engine",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className="min-h-full flex flex-col text-slate-900 bg-slate-50 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
