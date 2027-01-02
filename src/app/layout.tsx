import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Kaywa Salon Muslimah | Private Hijab-Friendly Salon & Spa | Metland Cibitung",
  description:
    "Kaywa Salon Muslimah di Metland Cibitung, Cikarang Barat. Rating 5.0 dari 675 ulasan Google. 100% khusus muslimah untuk Hijab Hair Care, Body Spa, Halal Facial, & Wudhu Nail Care.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="no-scrollbar">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-sand-bg text-deep antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
