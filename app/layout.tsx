import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const title = "Sarmas Hussain — Full-Stack Developer | AI/ML Enthusiast";
export const metadata: Metadata = {
  title,
  description: "Engineering student building practical projects with AI/ML and full-stack technologies. Featured: NISHAAN. Future U 1st Place.",
  openGraph: { title, description: "Engineering student building practical projects with AI/ML and full-stack technologies.", type: "website" },
  icons: { icon: `${basePath}/icon.svg` },
};
export const viewport: Viewport = { themeColor: "#f4f3ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
