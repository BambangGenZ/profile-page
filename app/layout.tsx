import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Alex Morgan — Code, systems, and useful technology",
  description: "A coding and technology creator sharing practical ideas, builds, and lessons.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
