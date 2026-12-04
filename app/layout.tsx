import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header/Header";
import { Toaster } from "react-hot-toast";
import ThemeContextProvider from '@/context/theme-context'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: 'Cherif | Portfolio',
  description: 'Portfolio Merzoud Cherif',
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="container-fluid flex darK:bg-red-500 justify-center w-screen h-auto items-center">
          <div className="row flex justify-center items-center w-full h-full">
            <div className="col flex justify-between items-center w-full h-full">
              <ThemeContextProvider>
                <Header />
                <Toaster position="top-right" />
                {children}
              </ThemeContextProvider> 
            </div>
          </div>
        </div>             
      </body>
    </html>
  );
}
