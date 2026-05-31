import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: "BDL Studio Elite — Agence Créative Premium",
  description: "Audiovisuel · Design · Code · Drone · E-Learning — Yaoundé, Cameroun",
  keywords: ["agence créative", "cameroun", "yaoundé", "audiovisuel", "design", "développement"],
  openGraph: {
    title: "BDL Studio Elite",
    description: "Agence créative premium — Yaoundé, Cameroun",
    url: "https://bdlstudio3.com",
    siteName: "BDL Studio",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
