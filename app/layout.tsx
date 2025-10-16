import type React from "react"
import type { Metadata } from "next/dist/lib/metadata/types/metadata-interface"
import ClientLayout from "./ClientLayout"

export const metadata: Metadata = {
  title: {
    default: "Pedro Ortega Moyano | Senior Java Developer",
    template: "%s | Pedro Ortega Moyano",
  },
  description:
    "Senior Java Developer specializing in backend development with Spring, microservices, and cloud solutions.",
  keywords: ["Java Developer", "Spring Framework", "Microservices", "Backend Development", "Pedro Ortega Moyano"],
  authors: [{ name: "Pedro Ortega Moyano" }],
  creator: "Pedro Ortega Moyano",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pedroortega.dev",
    title: "Pedro Ortega Moyano | Senior Java Developer",
    description:
      "Senior Java Developer specializing in backend development with Spring, microservices, and cloud solutions.",
    siteName: "Pedro Ortega Moyano Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pedro Ortega Moyano | Senior Java Developer",
    description:
      "Senior Java Developer specializing in backend development with Spring, microservices, and cloud solutions.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout>{children}</ClientLayout>
}

import "./globals.css"
