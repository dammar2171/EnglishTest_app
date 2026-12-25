import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { AuthHydrator } from "@/components/AuthHydrator";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "PrepPath",
  description: "PTE Academic and IELTS preparation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>
        <AuthHydrator>
          <Navbar />
          {children}
          <Footer />
        </AuthHydrator>
      </body>
    </html>
  );
}
