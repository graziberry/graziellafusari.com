import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { dominio } from "@/ritmos/dados";
import { Metricas } from "./Metricas";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(dominio),
  icons: { icon: { url: "/marca.svg", type: "image/svg+xml" } },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = { themeColor: "#FAF7F0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="estacao-verao" suppressHydrationWarning>
        {children}
        <Script src="/ritmos/interface.js" strategy="afterInteractive" />
        <Metricas />
      </body>
    </html>
  );
}
