import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "AI-Generated Art vs Real Artist Ownership",
  description: "An interactive technical study exploring the contrast between AI-generated art and traditional artist ownership rights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <p className="text-center text-gray-600 dark:text-gray-400">
              © 2025 AI Art Ownership Study - An Interactive Technical Presentation
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
