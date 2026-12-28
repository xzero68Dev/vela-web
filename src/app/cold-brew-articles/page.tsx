import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/cold-brew-articles`
const UPDATED = '2026-12-28'

export const metadata: Metadata = {
  title: 'รวมบทความกาแฟสกัดเย็น — ความรู้ + สูตรเมนูทำเอง | VeLA Cold Brew',
  description:
    'รวมบทความกาแฟสกัดเย็นทั้งหมดจาก VeLA — หัวเชื้อคืออะไร วิธีชง สัดส่วน เทียบกับดริป สุขภาพ/คาเฟอีน และสูตรเมนูทำเองที่บ้าน (Dirty Cookie, Apple Cold Brew) กดอ่านได้ครบที่นี่',
  keywords: ['บทความกาแฟสกัดเย็น', 'กาแฟสกัดเย็น', 'สูตรกาแฟสกัดเย็น', 'เมนูกาแฟสกัดเย็น', 'วิธีชงกาแฟสกัดเย็น', 'cold brew บทความ'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'รวมบทความกาแฟสกัดเย็น — ความรู้ + สูตรเมนูทำเอง',
    description: 'หัวเชื้อคืออะไร · วิธีชง · เทียบดริป · สุขภาพ · และสูตรเมนูทำเองที่บ้าน',
    url: URL, siteName: 'VeLA Cold Brew', type: 'website', locale: 'th_TH',
    images: [{ url: `${SITE}/logo.png`, alt: 'VeLA Cold Brew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'รวมบทความกาแฟสกัดเย็น — VeLA Cold Brew',
    description: 'ความรู้กาแฟสกัดเย็น + สูตรเมนูทำเองที่บ้าน',
  },
}

type Article = { href: string; emoji: string; title: string; desc: string }

const GUIDES: Article[] = [
  { href: '/cold-brew-concentrate', emoji: '📘', title: 'หัวเชื้อกาแฟสกัดเย็นคืออะไร', desc: 'cold brew concentrate คืออะไร ต่างจากกาแฟทั่วไปยังไง และใช้ยังไง' },
  { href: '/how-to-brew-cold-brew', emoji: '🥤', title: 'วิธีชงกาแฟสกัดเย็น สัดส่วนหัวเชื้อ:น้ำ', desc: 'ชงกาแฟสกัดเย็นจากหัวเชื้อ เริ่มที่ 1:1 แล้วปรับเข้ม-อ่อนได้ตามชอบ' },
  { href: '/cold-brew-vs-drip', emoji: '⚖️', title: 'กาแฟสกัดเย็นต่างจากดริปยังไง', desc: 'cold brew vs ดริป รสต่างกันแค่ไหน ขมไหม เลือกแบบไหนดี' },
  { href: '/cold-brew-health', emoji: '💪', title: 'กาแฟสกัดเย็นดีต่อสุขภาพไหม คาเฟอีนเท่าไหร่', desc: 'คาเฟอีน · กรดน้อยกว่ากาแฟร้อน · แคลอรี่ · ดื่มแค่ไหนพอดี' },
  { href: '/cold-brew-diet', emoji: '🥗', title: 'กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก', desc: 'สายคุมน้ำหนักดื่มกาแฟดำสกัดเย็นยังไง อะไรทำให้แคลพุ่ง' },
]

const RECIPES: Article[] = [
  { href: '/cold-brew-recipes', emoji: '🧋', title: 'รวมเมนูกาแฟสกัดเย็นทำเองที่บ้าน', desc: '7 สูตรเมนูกาแฟสกัดเย็นทำง่ายใน 5 นาที จากหัวเชื้อ VeLA' },
  { href: '/dirty-cookie-cold-brew', emoji: '🍪', title: 'Dirty Cookie Cold Brew (มีคลิป)', desc: 'โคลด์บรูท็อปโคลด์โฟมนมคุกกี้แอนด์ครีม ทำเองใน 5 นาที' },
  { href: '/apple-cold-brew', emoji: '🍎', title: 'Apple Cold Brew น้ำแอปเปิ้ลแยกชั้น', desc: 'กาแฟสกัดเย็นน้ำแอปเปิ้ลแยกชั้นสวย ท็อปโคลด์โฟมอบเชย เมนูเทศกาล' },
  { href: '/kinako-cold-brew', emoji: '🫘', title: 'Kinako Cold Brew นมถั่วเหลืองคั่ว', desc: 'กาแฟสกัดเย็นกับนมผงถั่วเหลืองคั่ว (คินาโกะ) หอมถั่ว ท็อปโฟมนุ่ม' },
  { href: '/salted-caramel-shaken-cold-brew', emoji: '🧂', title: 'Salted Caramel Shaken Cold Brew', desc: 'กาแฟสกัดเย็นรส Honey เขย่ากับคาราเมล + เกลือจนฟองนุ่ม หวานเค็มกลมกล่อม' },
]

const ALL = [...GUIDES, ...RECIPES]

export default function ColdBrewArticlesPage() {
  const itemListLd = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: 'รวมบทความกาแฟสกัดเย็น — VeLA Cold Brew',
    description: 'รวมบทความความรู้กาแฟสกัดเย็นและสูตรเมนูทำเองที่บ้านจาก VeLA Cold Brew',
    url: URL, inLanguage: 'th-TH',
    isPartOf: { '@type': 'WebSite', name: 'VeLA Cold Brew', url: SITE },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: ALL.map((a, i) => ({
        '@type': 'ListItem', position: i + 1, name: a.title, url: `${SITE}${a.href}`,
      })),
    },
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'บทความกาแฟสกัดเย็น', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }

  const Card = (a: Article) => (
    <Link key={a.href} href={a.href}
      style={{ display: 'block', background: C.card, border: `1px solid ${C.line}`, borderRadius: 16, padding: '18px 18px', textDecoration: 'none', color: C.brown }}>
      <div style={{ fontSize: 28, marginBottom: 6 }}>{a.emoji}</div>
      <p style={{ fontWeight: 800, fontSize: 16, lineHeight: 1.35, margin: '0 0 6px' }}>{a.title}</p>
      <p style={{ fontSize: 14, lineHeight: 1.55, margin: 0, color: '#5a4a3c' }}>{a.desc}</p>
    </Link>
  )

  return (
    <>
      <Script id="ld-collection-articles" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <Script id="ld-breadcrumb-articles" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 20px 72px' }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> › <span>บทความกาแฟสกัดเย็น</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 10px' }}>
            รวมบทความกาแฟสกัดเย็น — ความรู้ + สูตรเมนูทำเอง
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: '#4a3a2c', margin: '0 0 36px', maxWidth: 680 }}>
            รวมทุกเรื่องเกี่ยวกับ<strong>กาแฟสกัดเย็น</strong> — ตั้งแต่หัวเชื้อคืออะไร วิธีชง สัดส่วน
            ไปจนถึงสูตรเมนูทำเองที่บ้าน กดอ่านบทที่สนใจได้เลย
          </p>

          <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 14px' }}>📚 ความรู้ & ไกด์</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14, marginBottom: 40 }}>
            {GUIDES.map(Card)}
          </div>

          <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 14px' }}>🧋 สูตรเมนูทำเอง</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14, marginBottom: 8 }}>
            {RECIPES.map(Card)}
          </div>

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '40px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากลองกาแฟสกัดเย็นของ VeLA?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อกาแฟสกัดเย็นเข้มข้น สกัดเย็นกว่า 20 ชม. ผลิตสดทุกวันจากภูเก็ต — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </div>
      </main>
    </>
  )
}
