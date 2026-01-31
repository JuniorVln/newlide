import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "New Life | Revolução em Saúde e Prosperidade",
  description: "Acesse a tecnologia nutricional mais avançada do mercado e construa um legado de prosperidade. New Life: O futuro do bem-estar.",
  icons: {
    icon: "/Assets/Images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${playfair.variable} font-sans bg-midnight text-slate-50 antialiased selection:bg-gold-start/30 selection:text-gold-mid overflow-x-hidden`}
      >
        <div className="flex flex-col min-h-screen relative">
          {/* Global ambient glow effect */}
          <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] opacity-30 animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold-start/5 rounded-full blur-[120px] opacity-20"></div>
          </div>

          <Navbar />
          <main className="flex-grow pt-24">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
