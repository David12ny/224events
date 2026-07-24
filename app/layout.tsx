import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "224 Event Solutions — Professional Event Staffing You Can Trust",
  description:
    "Premier event staffing agency supplying trained waiters, bartenders, runners, porters, hostesses, and catering staff for private and corporate events.",
  keywords: [
    "event staffing",
    "waiters for hire",
    "bartenders",
    "event hostesses",
    "catering staff",
    "corporate events",
    "private events",
    "224 Event Solutions",
    "Leo Kesho",
  ],
  authors: [{ name: "224 Event Solutions" }],
  openGraph: {
    title: "224 Event Solutions — Professional Event Staffing",
    description:
      "Trained waiters, bartenders, runners, porters, hostesses, models, and catering staff for premium events.",
    type: "website",
    locale: "en_ZA",
  },
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#0a0806",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
