import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konferensresa till Åre",
  description:
    "Landningssida för en konferensresa till Åre med program, praktisk information och anmälan.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <body>{children}</body>
    </html>
  );
}
