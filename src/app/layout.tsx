import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import CaseStudy from "@/components/CaseStudies";
import AboutUs from "@/components/AboutUs";

export const metadata: Metadata = {
  title: "Ayush Axaon Next.js App",
  description: "Ayush Designed and Developed this Next.js Application for Axaon testing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-slate-950 text-black dark:text-white transition-colors duration-300 antialiased">
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <CaseStudy/>
          <AboutUs/>
          <Footer />
      </body>
    </html>
  );
}
