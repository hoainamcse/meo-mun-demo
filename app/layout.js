import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Mèo Mun — Meow Lab Studio",
  description:
    "Case study: bộ nhận diện thương hiệu Mèo Mun — quán cà phê mèo tại Đà Lạt. Thực hiện bởi Meow Lab Studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
