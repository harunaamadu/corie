import type { Metadata } from "next";
import "./globals.css";
import NotificationBar from "@/components/layout/NotificationBar";
import Header from "@/components/layout/Header";

import { Montserrat, Lato } from "next/font/google";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

const lato = Lato({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Corie - Fashion for Every Occasion",
  description: "Discover stylish and elegant clothing for all your special events with Corie. From evening gowns to cocktail dresses, find your perfect look today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.variable} ${lato.variable} antialiased font-sans bg-background text-foreground`}
      >
        <NotificationBar
          message="We're launching our new mobile app!"
        />
        <Header />
        {children}
      </body>
    </html>
  );
}
