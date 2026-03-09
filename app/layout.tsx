export const metadata = {
  title: "Riko's Collection",
  description: "Cute Korean Fashion Shop"
}

import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}