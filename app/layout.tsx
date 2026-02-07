import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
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
  title: "Leonardo's Blog",
  description: "Tecnologia, humor, religião e cotidiano.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background font-sans text-foreground flex flex-col`}
      >
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
          {children}
        </main>
        <footer className="border-t py-6 text-center text-sm text-muted-foreground bg-muted/30">
          <div className="container mx-auto">
            © {new Date().getFullYear()} Leonardo&apos;s Blog. Todos os direitos reservados.
          </div>
        </footer>
      </body>
    </html>
  );
}
