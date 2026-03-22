import type { Metadata } from "next";
import {
  Bebas_Neue,
  Inter,
  Montserrat,
  Poppins,
} from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

const bebas = Bebas_Neue({
  subsets: ["latin"],
  variable: "--font-bebas",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Thirumala Engineering Works — OEM Manufacturing",
  description:
    "Complete OEM manufacturing partner delivering hot forged and precision machined components for industrial and engineering businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} ${poppins.variable} ${bebas.variable}`}
    >
      <body className="font-poppins">{children}</body>
    </html>
  );
}
