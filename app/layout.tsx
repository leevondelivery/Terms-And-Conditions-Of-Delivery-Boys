import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Delivery Partner Terms & Conditions | Leevon delivery LLP",
  description: "Official Terms and Conditions, eligibility requirements, payout terms, expenses, and conduct guidelines for Leevon delivery LLP Delivery Partners.",
  keywords: "delivery partner, terms and conditions, independent contractor, driver agreement, leevon delivery, rider rules",
  authors: [{ name: "Leevon Operations" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`} data-theme="light">
      <body>
        {children}
      </body>
    </html>
  );
}
