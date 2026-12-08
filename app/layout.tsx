import type { Metadata } from "next";
import { sitePath } from "./site-path";
import "./globals.css";

const publicOrigin = process.env.PAGES_ORIGIN;

export const metadata: Metadata = {
  title: "Zorrito — Desktop API Client",
  description: "Send requests, inspect responses, and organize your API work. Download Zorrito 2.0.1 for Windows, macOS, and Linux.",
  icons: { icon: sitePath("/zorrito.png") },
  ...(publicOrigin && {
    metadataBase: new URL(publicOrigin),
    openGraph: { title: "Zorrito — Desktop API Client", description: "Download Zorrito 2.0.1 and see how it works.", images: [sitePath("/demo/poster.png")] },
  }),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
