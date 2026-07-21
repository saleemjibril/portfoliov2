import { Inter, Anton } from "next/font/google";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
});

export const metadata = {
  title: "Saleem Jibril — Software Engineer",
  description:
    "Software Engineer with 4 years building scalable web applications in fintech, blockchain, and agriculture. Expert in React, TypeScript, Next.js, and modern frameworks delivering high-performance solutions.",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Saleem Jibril — Software Engineer",
    description:
      "Software Engineer with 4 years building scalable web applications in fintech, blockchain, and agriculture.",
    siteName: "Saleem Jibril",
  },
  twitter: {
    card: "summary_large_image",
    site: "@saleemjibril",
    title: "Saleem Jibril — Software Engineer",
    description:
      "Software Engineer with 4 years building scalable web applications in fintech, blockchain, and agriculture.",
  },
};

// Applies a saved dark preference before first paint to avoid a theme flash.
const themeInitScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
