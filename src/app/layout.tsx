import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import AppShell from "@/components/shell/AppShell";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

// Stand-in for Acid Grotesk, Sound's licensed title face.
const title = Schibsted_Grotesk({
  variable: "--font-title-face",
  subsets: ["latin"],
  weight: ["500", "600"],
});

// Stand-in for NB Architekt Neue, used by the release countdown.
const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sound",
  description: "Discover new music and prove you were there first",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${title.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
