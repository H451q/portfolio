import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";
import Walker from "@/components/ui/Walker";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata = {
  title: "Muhammad Hashiq | Data & Business Analyst",
  description: "Portfolio of Muhammad Hashiq, a Data & Business Analyst specializing in SQL, Python, and Power BI.",
  openGraph: {
    title: "Muhammad Hashiq | Data & Business Analyst",
    description: "I turn complex data into actionable business insights.",
    url: "https://your-vercel-url.vercel.app", // Update this when deployed
    siteName: "Muhammad Hashiq",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Cursor />
        <Walker /> {/* Add this */}
        {children}
      </body>
    </html>
  );
}