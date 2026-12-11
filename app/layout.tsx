import type React from "react"
import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://dispatching.pro"),
  title: "Truck Dispatch for U.S. Owner-Operators | Dispatching.Pro",
  description: "Independent dispatch support for U.S. dry van and reefer owner-operators. Discuss your equipment, lanes, and how you want loads handled.",
  authors: [{ name: "Dispatching.Pro" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    siteName: "Dispatching.Pro",
    type: "website",
  },
  twitter: {
    card: "summary",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body className={GeistSans.className}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-C5QW4MHEM7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-C5QW4MHEM7');
          `}
        </Script>
        {children}
      </body>
    </html>
  )
}
