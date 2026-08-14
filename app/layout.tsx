import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onam Unfiltered",
  description: "Your Onam photo. Our AI. No mercy. Powered by IEDC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
