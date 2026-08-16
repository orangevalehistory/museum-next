import { Playfair_Display } from "next/font/google";
import Header from "@/components/Header";
import siteMetadata from "@/siteMetadata.json";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: siteMetadata.title,
    template: `%s / ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} h-full`}>
      <body className="min-h-full flex flex-col font-playfair">
        <div className="mx-auto w-full min-w-0">
          <Header siteTitle={siteMetadata.title} />
          <main>{children}</main>
          <footer
            style={{
              marginTop: "var(--space-5)",
              fontSize: "var(--font-sm)",
            }}
          >
            <h3 className="flex flex-col mx-auto md:flex-row justify-center ml-4">
              <div className="inline-block">
                &copy; 2022 - {new Date().getFullYear()}
              </div>
              <div className="hidden md:inline">&nbsp;|&nbsp;</div>
              <div className="inline tracking-wider">{siteMetadata.title}</div>
              <div className="hidden md:inline">&nbsp;|&nbsp;</div> All Rights
              Reserved
            </h3>
          </footer>
        </div>
      </body>
    </html>
  );
}
