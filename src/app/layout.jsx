import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
import Providers from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });
const heading = Playfair_Display({ subsets: ["latin"], variable: "--font-heading" });

export const metadata = {
  title: { default: "BookNook", template: "BookNook | %s" },
  description: "BookNook is a small online library. Add a book, borrow a book, return a book.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={heading.variable}>
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}