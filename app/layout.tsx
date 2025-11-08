import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Personalizoni Shishet - BLACK FRIDAY",
  description: "Personalizoni shishet me logo, foto, shkrime sipas dëshirës",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}
