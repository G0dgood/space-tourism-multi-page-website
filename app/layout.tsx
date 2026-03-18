import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageBackground from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Frontend Mentor | Space Tourism",
  description: "Space tourism multi-page website challenge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">
        <PageBackground />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
