import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AgeGate from "@/components/layout/AgeGate";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eros Hub - Diretório Premium de Acompanhantes com Reviews Verificados",
  description: "Encontre acompanhantes e massagistas verificadas em Recife, Olinda, João Pessoa e todo o Nordeste. Reviews reais, perfis verificados, 100% seguro.",
  keywords: "acompanhantes, massagistas, Recife, Olinda, João Pessoa, Natal, Fortaleza, verificadas, reviews",
  openGraph: {
    title: "Eros Hub - Diretório Premium com Reviews Verificados",
    description: "Encontre acompanhantes e massagistas verificadas no Nordeste",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-[#F8F9FA]`}
      >
        <AgeGate />
        <Header />
        <main className="min-h-screen pt-24 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
