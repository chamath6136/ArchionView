import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Archion View | 3D Architectural Model Viewer",
  description: "View, annotate, export, and securely share 3D architectural models through a web-based interface.",
  keywords: ["architecture", "3D viewer", "architectural models", "BIM", "collaboration"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
