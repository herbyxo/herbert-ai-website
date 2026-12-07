import Script from 'next/script'
import { Geist, Geist_Mono, Instrument_Serif, Bricolage_Grotesque } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Header from './components/Header'
import Footer from './components/Footer'
import LenisProvider from './components/motion/LenisProvider'
import FirstTouch from './components/FirstTouch'
import { OG_IMAGE } from './components/site/og'
import { JsonLd, siteGraph } from './components/site/schema'
import './globals.css'

// Only the weights the site actually uses. Every extra weight is another file
// competing for bandwidth in the window before the headline paints, and a
// Lighthouse mobile audit put LCP at 6.1s with 123KB of fonts in flight.
// Audited against the codebase: font-bold (700), font-semibold (600),
// font-medium (500) and the 400 default are used; 300 was used nowhere.
const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
})
// Italic only: the serif appears exclusively through `.serif-em`, which sets
// font-style italic. The upright face was downloaded on every page and used on
// none of them.
// Neither of the next two is used by a live page since the hands-off pass of
// 22 Nov 2026 moved the last May-register pages onto Geist: the serif is used
// nowhere and Bricolage only by one lab drawing. They stay declared until the
// lab is removed, but are no longer preloaded, so no visitor downloads them.
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
  preload: false,
})
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-bricolage',
  display: 'swap',
  preload: false,
})

const SITE_URL = 'https://herbert-aisolutions.com'
const SITE_NAME = 'Herbert AI'
// One description for the meta tag and the JSON-LD, so they can't drift apart.
const SITE_DESC =
  'Custom software and AI for small businesses, built in Adelaide by Will Herbert. A free AI audit finds the job that costs you most, then your first AI employee takes it, live in 14 days.'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // The tab is the page's name and the business, with a straight line between
    // (Will, 4 Dec 2026: "the tab name says pricing. It should just be pricing.
    // Don't show the free AI audit thing ... have the home page just say home
    // page dash Herbert AI, or not dash, like the line"). Search engines read the
    // description and the page itself for what the business does. The home
    // page and How It Works keep the words people search, since the title is
    // also what a search result shows (Will, 4 Dec 2026: "Yes, put it back",
    // after the AI search check; docs/aeo/PLAN.md, M1).
    default: 'Herbert AI | Custom software and AI for small businesses',
    template: '%s | Herbert AI',
  },
  description: SITE_DESC,
  applicationName: SITE_NAME,
  authors: [{ name: 'Will Herbert', url: `${SITE_URL}/about` }],
  creator: 'Will Herbert',
  publisher: SITE_NAME,
  keywords: [
    'custom software for small business',
    'AI for small business',
    'AI employees',
    'AI automation Adelaide',
    'small business automation',
    'workflow automation',
    'AI receptionist',
    'AI voice agents',
    'business dashboards',
    'Adelaide web design',
    'Adelaide',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Custom Software & AI for Small Business | Herbert AI, Adelaide',
    description:
      'A free AI audit finds the job that costs you most. Your first AI employee takes it, live in 14 days. Built in Adelaide by Will Herbert.',
  },
  // No hardcoded twitter title/description — it overrode every page's own
  // values. Twitter falls back to per-page openGraph.
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} ${bricolage.variable}`}>
      <head>
        {/* The TLS handshake to Google's tag host costs ~490ms on mobile
            (Lighthouse estimate) and it is paid serially when the tag loads.
            Opening the connection early overlaps it with the rest of the page. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-cream text-ink font-sans">
        <a href="#main" className="skip-link">Skip to content</a>
        <LenisProvider>
          <Header />
          <main id="main" className="flex-grow">{children}</main>
          <Footer />
        </LenisProvider>
        {/* Where the visitor first came from, for the audit form (attribution.js). */}
        <FirstTouch />
        <JsonLd data={siteGraph(SITE_DESC)} />
        <Analytics />
        <SpeedInsights />
        {/* Google Ads tag: conversion tracking for paid campaigns.
            lazyOnload, not afterInteractive. At 145KB (60KB of it unused) this
            is the single heaviest asset on the site, and on afterInteractive it
            competed for bandwidth in the window before the headline painted:
            the tag measuring ad conversions was hurting the ad quality score
            that decides whether the ads serve at all. Conversions are unaffected
            because the event fires on /pilot/thanks, which queues into
            window.dataLayer before this library arrives, and gtag replays that
            queue on load. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18228080032"
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18228080032');`}
        </Script>
      </body>
    </html>
  )
}
