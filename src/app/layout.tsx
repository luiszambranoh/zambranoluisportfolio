import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luis Zambrano",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background flex justify-center">
        {children}
      </body>
    </html>
  );
}
