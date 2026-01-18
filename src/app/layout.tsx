import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "@/styles/globals.css";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "@/components/theme-provider";
import { EtheralShadow } from "@/components/ui/etheral-shadow";
import { ContractsProvider } from "@/contexts/ContractsContext";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Signed - Contract Management",
  description: "Manage and track all your contracts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased relative`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          <ContractsProvider>
            <div className="fixed inset-0 z-0 pointer-events-none">
                <EtheralShadow
                    color="#A1887F" 
                    animation={{ scale: 100, speed: 80 }}
                    noise={{ opacity: 0.4, scale: 1 }} 
                    sizing="fill"
                    className="w-full h-full opacity-100" 
                />
            </div>

            <div className="relative flex min-h-screen flex-col bg-background/40 backdrop-blur-[2px] z-10">
                <Header />
                <main className="flex-1 w-full max-w-[1280px] mx-auto px-6 py-6">{children}</main>
            </div>
          </ContractsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
