import { Inter, Playfair_Display } from "next/font/google";
import Providers from "@/lib/providers";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "LUMIN | Modern Essentials",
  description: "A premium fashion ecommerce experience",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={cn(inter.variable, playfair.variable, "antialiased font-sans")}>
        <Providers>
            {children}
        </Providers>
      </body>
    </html>
  );
}
