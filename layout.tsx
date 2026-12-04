import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rakeezah IT | Technology & IT Solutions",
  description: "IT support, networking, infrastructure and security services for businesses in Egypt."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
