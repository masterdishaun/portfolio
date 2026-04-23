import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ConsoleCredit } from "@/components/console-credit";

export const metadata: Metadata = {
  title: {
    default: "Luxton Solicitors — City-grade counsel. Human-first service.",
    template: "%s · Luxton Solicitors",
  },
  description:
    "A modern UK law firm delivering City-grade counsel across family, corporate, property, employment, immigration, dispute resolution and private client matters.",
  metadataBase: new URL("https://luxtonsolicitors.co.uk"),
  openGraph: {
    title: "Luxton Solicitors",
    description: "Counsel with conviction. Outcomes that endure.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ConsoleCredit />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
