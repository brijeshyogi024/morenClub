import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Moren Club | Premium Streetwear",
  description: "Moren Club is a modern streetwear clothing brand offering trendy apparel for men and women. Discover the latest drops in street fashion.",
  keywords: "streetwear, fashion, clothing, moren club, trendy apparel, sneakers, joggers",
  icons: {
    icon: "/logo3.jpg",
    apple: "/logo3.jpg",
  },
  openGraph: {
    title: "Moren Club | Premium Streetwear",
    description: "Discover the latest drops in street fashion at Moren Club.",
    images: [
      {
        url: "/logo3.jpg",
        width: 1200,
        height: 630,
        alt: "Moren Club Logo",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo3.jpg" sizes="any" />
      </head>
      <body>
        <StoreProvider>
          <Navbar />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}

