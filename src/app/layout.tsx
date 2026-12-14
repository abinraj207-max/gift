import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { birthdayConfig } from "@birthday-config";
import "./globals.css";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-italic.woff2",
      weight: "500 600",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans-normal.woff2",
      weight: "300 600",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const dancing = localFont({
  src: [
    {
      path: "./fonts/dancing-script-normal.woff2",
      weight: "500 700",
      style: "normal",
    },
  ],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: birthdayConfig.siteMetadata.title,
  description: birthdayConfig.siteMetadata.description,
};

export const viewport: Viewport = {
  themeColor: "#050917",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${dancing.variable} h-full`}
    >
      <body className="min-h-full bg-[#050917] text-[#FBF6EC] antialiased selection:bg-[#F5C451]/30 selection:text-[#FBF6EC]">
        {children}
      </body>
    </html>
  );
}
