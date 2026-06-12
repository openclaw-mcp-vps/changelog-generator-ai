import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Generator AI — Generate changelogs from Git commits using AI",
  description: "Analyzes Git commits and generates user-friendly changelogs with categorization and release notes formatting for product teams and solo developers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="39adf988-faba-4db7-adc4-c3e3f78ae9f7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
