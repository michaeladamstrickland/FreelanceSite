import { PropsWithChildren } from "react";
import Navbar from "@/components/Navbar";
import { SeoHead } from "@/utils/seo";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function Layout({ children }: PropsWithChildren) {
  return (
    <>
      <SeoHead />
      <div className={`${inter.className} min-h-screen bg-black text-white`}>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-6xl px-6 md:px-10">
          {children}
        </main>
      </div>
    </>
  );
}
