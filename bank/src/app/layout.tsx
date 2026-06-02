import type { Metadata } from "next";
import { cookies } from "next/headers";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsultationOverlay from "@/components/ConsultationOverlay";
import ThemeSync from "@/components/ThemeSync";
import { parseTheme } from "@/lib/theme";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Apex Business Finance | BG, LC, SBLC & Project Funding",
    template: "%s | Apex Business Finance",
  },
  description:
    "Trust-first trade finance advisory. Bank guarantees, letters of credit, standby LCs, and project funding explained in plain language.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const theme = parseTheme(cookieStore.get("theme")?.value);

  return (
    <html
      lang="en"
      data-theme={theme}
      className={`${dmSans.variable} ${sourceSerif.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans antialiased">
        <ThemeSync />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsultationOverlay />
      </body>
    </html>
  );
}
