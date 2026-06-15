import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TabRecord — Browser Automation Recorder for QA Teams',
  description: 'Chrome extension that records user interactions and generates Playwright/Selenium test scripts automatically. Built for QA engineers at SaaS companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c0750545-56a4-499e-9f18-873b24203f81"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
