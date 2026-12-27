import { Inter, Poppins } from "next/font/google";
// Font custom: taruh file di src/fonts, lalu ganti `custom` di bawah dengan:
// import localFont from "next/font/local";
// const custom = localFont({ src: "../fonts/MyFont.woff2", variable: "--font-app" });

const inter = Inter({ subsets: ["latin"], variable: "--font-app", preload: false });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-app",
  preload: false,
});
const custom = inter;

export const fonts = { inter, poppins, custom };
