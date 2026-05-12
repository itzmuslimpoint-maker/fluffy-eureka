import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'VoiceForge AI — Cold Calling Intelligence Platform',
  description: 'AI-powered cold calling platform with real-time voice synthesis, conversation AI, and intelligent lead management.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-bg text-white font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
