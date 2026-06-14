import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dmsans",
  display: "swap",
});

export const metadata = {
  title: "Himalaya Sagar — Uttam Nagar's Family Favourite",
  description:
    "Pure vegetarian flavours, comforting meals, and unforgettable family dining in Uttam Nagar, Delhi. North Indian, South Indian, Chinese, snacks & sweets — served with warmth for generations.",
  keywords: [
    "Himalaya Sagar",
    "Uttam Nagar restaurant",
    "pure vegetarian restaurant Delhi",
    "family restaurant Uttam Nagar",
    "North Indian South Indian Chinese",
  ],
  openGraph: {
    title: "Himalaya Sagar — Uttam Nagar's Family Favourite",
    description:
      "Pure vegetarian flavours and comforting family dining in Uttam Nagar, Delhi.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
