import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PodcastMatch – Match Podcasters with Relevant Sponsors Automatically",
  description: "AI-powered sponsor matching for podcasters. Analyze your content, find perfect sponsors, track performance, and handle negotiations — all in one place."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="31db85a3-0792-4a82-9b9a-3f1f297937ad"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
