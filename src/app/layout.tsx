import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elliot Damarjian — Software Developer",
  description:
    "Portfolio of Elliot Damarjian, a software developer building full-stack and backend systems with C#, Python, TypeScript, and Kotlin.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <div
          aria-hidden="true"
          className="grid-field pointer-events-none fixed inset-0 z-0"
        />
        <div
          aria-hidden="true"
          className="trace-accents pointer-events-none fixed inset-0 z-0 opacity-[0.06]"
        />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
      </body>
    </html>
  );
}
