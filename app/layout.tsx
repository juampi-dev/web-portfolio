import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Syne, DM_Mono } from "next/font/google"
import "./globals.css"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
})

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
})

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-dm-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "juampi.dev — Full-stack developer & digital builder",
  description:
    "Construyo experiencias web, sistemas y automatizaciones con criterio tecnico, visual y narrativo.",
  openGraph: {
    title: "juampi.dev — Full-stack developer & digital builder",
    description:
      "Construyo experiencias web, sistemas y automatizaciones con criterio tecnico, visual y narrativo.",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0c0e",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="es"
      className={`${instrumentSerif.variable} ${syne.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  )
}
