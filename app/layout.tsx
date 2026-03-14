import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOY coder - Premium Tools & Services",
  description: "This website provides an EWB Hook Tool platform. It offers multiple features, including bypass functionality, URL shortening, webhook support, and a variety of integrated UI components",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "DOY coder - Premium Tools & Services",
    description: "This website provides an EWB Hook Tool platform. It offers multiple features, including bypass functionality, URL shortening, webhook support, and a variety of integrated UI components",
    images: [{ url: "/icon.png" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "DOY coder - Premium Tools & Services",
    description: "This website provides an EWB Hook Tool platform. It offers multiple features, including bypass functionality, URL shortening, webhook support, and a variety of integrated UI components",
    images: ["/icon.png"],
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
