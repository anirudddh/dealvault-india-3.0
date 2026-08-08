import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DealVault India | Smart Finds Under ₹5,000",
  description: "Curated products, buying guides and comparisons for Indian shoppers.",
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}