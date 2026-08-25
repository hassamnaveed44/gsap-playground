import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "GSAP Interactive Lab | Mindpath Style",
  description: "Interactive parameter playground for mastering GSAP animations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} overflow-x-hidden`}>
      <body className="min-h-screen bg-[#F8F9FD] text-slate-900 font-sans antialiased overflow-x-hidden">
        {/* Mindpath Clean Nav */}
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="h-8 w-8 shrink-0 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-xs tracking-wider">GS</span>
              </div>
              <span className="font-heading font-bold text-slate-900 text-sm sm:text-base tracking-tight">
                GSAP Studio
              </span>
              <span className="hidden sm:inline-block text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Interactive Lab
              </span>
            </div>
            <div className="text-[11px] sm:text-xs font-medium text-slate-500">
              Videos 1 & 2 Concepts
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}