import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zorrito — Desktop API Client",
  description: "Send requests, inspect responses, and organize your API work. Download Zorrito 2.0.1 for Windows, macOS, and Linux.",
  icons: { icon: "/zorrito.png" },
  openGraph: { title: "Zorrito — Desktop API Client", description: "Download Zorrito 2.0.1 and see how it works.", images: ["/demo/poster.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
