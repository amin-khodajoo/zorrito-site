import type { Metadata } from "next";
import "./globals.css";

const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  title: "Zorrito — Desktop API Client",
  description: "Send requests, inspect responses, and organize your API work. Download Zorrito 2.0.1 for Windows, macOS, and Linux.",
  icons: { icon: "/zorrito.png" },
  ...(productionDomain && {
    metadataBase: new URL(`https://${productionDomain}`),
    openGraph: { title: "Zorrito — Desktop API Client", description: "Download Zorrito 2.0.1 and see how it works.", images: ["/demo/poster.png"] },
  }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
