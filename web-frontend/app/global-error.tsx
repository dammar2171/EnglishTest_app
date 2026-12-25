"use client";

import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Button } from "@/components/ui/button";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-background font-sans text-foreground antialiased">
        <main className="flex min-h-screen items-center justify-center px-4 py-16">
          <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive-container/40">
              <span className="text-title-lg font-semibold text-destructive">!</span>
            </div>
            <p className="mt-6 text-label-sm font-medium uppercase tracking-[0.16em] text-destructive">
              Application error
            </p>
            <h1 className="mt-2 text-headline-md">Something broke</h1>
            <p className="mt-2 text-body-sm leading-6 text-muted-foreground">
              A critical error occurred. Try reloading this page.
            </p>
            {error.digest && (
              <p className="mt-4 rounded-md bg-surface-low px-3 py-2 font-mono text-label-sm text-muted-foreground">
                Error ID: {error.digest}
              </p>
            )}
            <Button onClick={reset} className="mt-8 h-10 px-5 text-label-lg">
              Try again
            </Button>
          </div>
        </main>
      </body>
    </html>
  );
}
