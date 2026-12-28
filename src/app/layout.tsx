import type { Metadata } from 'next'
import Script from 'next/script'
import { AuthProvider } from '@/context/AuthContext'
import OaiqTracker from '@/components/OaiqTracker'
import TopBar from '@/components/TopBar'
import './globals.css'

const OAI_PIXEL_ID = process.env.NEXT_PUBLIC_OAI_PIXEL_ID || ''
const CLARITY_ID   = process.env.NEXT_PUBLIC_CLARITY_ID || ''

export const metadata: Metadata = {
  metadataBase: new URL('https://velacoldbrew.com'),
  title: {
    default: 'VeLA Cold Brew หัวเชื้อกาแฟสกัดเย็น ภูเก็ต · 1 ถุงชงได้ 10 แก้ว',
    template: '%s | VeLA Cold Brew Coffee',
  },
  description: 'หัวเชื้อกาแฟสกัดเย็นเข้มข้น (cold brew concentrate) จากภูเก็ต — 1 ถุงชงได้ ~10 แก้ว เมล็ด Arabica แม่จันใต้ ไม่มีน้ำตาล ผลิตสดทุกวัน สั่งออนไลน์ ส่งฟรีทั่วไทย',
  keywords: [
    'cold brew', 'cold brew concentrate', 'กาแฟสกัดเย็น', 'กาแฟสกัดเย็นเข้มข้น',
    'หัวเชื้อกาแฟ', 'ภูเก็ต', 'VeLA', 'กาแฟ', 'สั่งออนไลน์', 'ส่งทั่วไทย',
  ],
  authors: [{ name: 'VeLA Cold Brew Coffee' }],
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: 'https://velacoldbrew.com',
    siteName: 'VeLA Cold Brew Coffee',
    title: 'VeLA Cold Brew หัวเชื้อกาแฟสกัดเย็น ภูเก็ต · 1 ถุงชงได้ 10 แก้ว',
    description: 'หัวเชื้อกาแฟสกัดเย็นจากภูเก็ต 1 ถุงชงได้ ~10 แก้ว ไม่มีน้ำตาล ผลิตสดทุกวัน — สั่งออนไลน์ ส่งฟรีทั่วไทย',
    images: [{ url: '/logo.png', width: 800, height: 600, alt: 'VeLA Cold Brew Coffee' }],
  },
  twitter: {
    card: 'summary',
    title: 'VeLA Cold Brew หัวเชื้อกาแฟสกัดเย็น ภูเก็ต · 1 ถุง 10 แก้ว',
    description: 'หัวเชื้อกาแฟสกัดเย็นจากภูเก็ต 1 ถุง ~10 แก้ว ไม่มีน้ำตาล ส่งฟรีทั่วไทย',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>
        {/* แถบประกาศบนสุด — ส่งฟรีทุกออเดอร์ (ซ่อนในส่วน /admin + ตอนพิมพ์) */}
        <TopBar />

        {/* Organization/WebSite JSON-LD อยู่ที่หน้าแรก (src/app/page.tsx) แล้ว — ไม่ใส่ Store ซ้ำที่นี่ กันสัญญาณ entity ชนกัน */}

        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GMGH6GDS9N"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-GMGH6GDS9N');
        `}</Script>

        {/* Facebook Pixel */}
        <Script id="fb-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          if (!window.__velaPixelInit) {
            window.__velaPixelInit = true;
            fbq('init', '1799362394566251');
            fbq('track', 'PageView');
          }
        `}</Script>
        <noscript>
          <img height="1" width="1" style={{display:'none'}}
            src="https://www.facebook.com/tr?id=1799362394566251&ev=PageView&noscript=1"
          />
        </noscript>

        {/* ChatGPT Ads (OpenAI Ads) Pixel — โหลดเฉพาะเมื่อตั้ง NEXT_PUBLIC_OAI_PIXEL_ID แล้ว */}
        {OAI_PIXEL_ID && (
          <>
            <Script src="https://bzrcdn.openai.com/sdk/oaiq.min.js" strategy="afterInteractive" />
            <Script id="oaiq-init" strategy="afterInteractive">{`
              window.oaiq = window.oaiq || function(){(window.oaiq.q = window.oaiq.q || []).push(arguments)};
              oaiq("init", { pixelId: "${OAI_PIXEL_ID}" });
            `}</Script>
          </>
        )}

        {/* Microsoft Clarity — โหลดเฉพาะเมื่อตั้ง NEXT_PUBLIC_CLARITY_ID แล้ว */}
        {CLARITY_ID && (
          <Script id="ms-clarity" strategy="afterInteractive">{`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_ID}");
          `}</Script>
        )}

        <AuthProvider>
          {OAI_PIXEL_ID && <OaiqTracker />}
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
