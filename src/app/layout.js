import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Sabnoor Fatima | AI/ML & Full-Stack Developer Portfolio',
  description: 'Portfolio website of Sabnoor Fatima, an IIT Patna B.Tech student and AI Developer at Outlier AI specializing in AI/ML, Semantic Search, Data Analytics, and Full-Stack Web Development.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
