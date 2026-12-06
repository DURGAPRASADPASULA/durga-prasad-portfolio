import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pasula Durga Prasad — B.Tech CSE Portfolio",
  description:
    "Agentic Build portfolio for Pasula Durga Prasad, B.Tech CSE 1st Year Student.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@500;700&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-obsidian text-neutral-100">
        {children}
      </body>
    </html>
  );
}
