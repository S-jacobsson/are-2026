import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Åre Conference 2026",
  description:
    "Travel details, schedule, activities and practical information for the yearly conference in Åre.",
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
