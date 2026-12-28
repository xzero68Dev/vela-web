import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/cold-brew-recipes`
const UPDATED = '2026-11-30'

export const metadata: Metadata = {
  title: '7 สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน ง่ายใน 5 นาที (จากหัวเชื้อ Cold Brew)',
  description:
    'รวมสูตรเมนูกาแฟสกัดเย็นทำเองที่บ้าน จากหัวเชื้อ cold brew ง่ายใน 5 นาที — อเมริกาโน่เย็น ลาเต้ น้ำผึ้ง ส้ม โกโก้ Dirty Cookie และ Dirty Cola Brew ไม่ต้องมีเครื่องชง',
  keywords: ['เมนูกาแฟสกัดเย็น', 'สูตรกาแฟสกัดเย็น', 'cold brew ทำเอง', 'เมนูกาแฟทำเองที่บ้าน', 'หัวเชื้อกาแฟสกัดเย็น เมนู', 'กาแฟสกัดเย็น ชงยังไง'],
  alternates: { canonical: URL },
  openGraph: {
    title: '7 สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน ง่ายใน 5 นาที',
    description: 'อเมริกาโน่ ลาเต้ น้ำผึ้ง ส้ม โกโก้ Dirty Cookie — สัดส่วนชงง่าย ไม่ต้องมีเครื่องชง',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: `${SITE}/articles/cold-brew-recipes.jpg`, width: 1200, height: 675, alt: 'เมนูกาแฟสกัดเย็น VeLA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '7 สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน',
    description: 'จากหัวเชื้อ cold brew — ชงง่าย ไม่ต้องมีเครื่องชง',
  },
}

const FAQ: { q: string; a: string }[] = [
  {
    q: 'ทำเมนูกาแฟสกัดเย็นเองที่บ้าน ต้องมีอุปกรณ์อะไรบ้าง?',
    a: 'แทบไม่ต้องมีอะไรเลยถ้าใช้หัวเชื้อ (concentrate) — มีแค่แก้ว น้ำแข็ง และน้ำหรือนม ก็ชงได้แล้ว ไม่ต้องมีเครื่องชงกาแฟ ไม่ต้องต้มน้ำ เทหัวเชื้อผสมตามสัดส่วนแล้วคนให้เข้ากันก็ดื่มได้เลย',
  },
  {
    q: 'สัดส่วนหัวเชื้อต่อน้ำ/นม เท่าไหร่ถึงจะอร่อย?',
    a: 'หัวเชื้อ VeLA เข้มข้น แนะนำเริ่มที่ 1:1 คือ หัวเชื้อ 1 ส่วน ต่อ น้ำหรือนม 1 ส่วน แล้วปรับตามชอบ ชอบเข้มใส่น้ำ/นมน้อยลง ชอบอ่อนเพิ่มน้ำ/นม แนะนำเริ่มจาก 1:1 ก่อนแล้วค่อยปรับ จะได้รสที่ชอบง่ายกว่า',
  },
  {
    q: 'เมนูไหนเหมาะกับคนไม่ชอบกาแฟขม?',
    a: 'ลาเต้สกัดเย็น (ใส่นม) และเมนูน้ำผึ้งเหมาะมาก เพราะนมและน้ำผึ้งช่วยลดความเข้มของกาแฟ ทำให้นุ่มและหวานกลมขึ้น ตัวกาแฟสกัดเย็นเองก็ขมน้อยกว่ากาแฟชงร้อนอยู่แล้ว',
  },
  {
    q: 'ชงทีเดียวหลายแก้วเก็บไว้ได้ไหม?',
    a: 'ตัวหัวเชื้อเก็บในตู้เย็นได้หลายวัน แต่เมนูที่ผสมนม/น้ำแข็งแล้วควรดื่มทันที ไม่ควรทิ้งไว้นาน แนะนำผสมทีละแก้วตอนจะดื่มจะได้รสสดที่สุด',
  },
  {
    q: 'ใช้กาแฟสกัดเย็นแบบพร้อมดื่มทำเมนูพวกนี้ได้ไหม?',
    a: 'ได้บางเมนู แต่จะเจือจางกว่าเพราะพร้อมดื่มถูกผสมน้ำมาแล้ว ถ้าอยากให้รสกาแฟชัดและปรับเข้ม-อ่อนได้เอง ใช้หัวเชื้อ (concentrate) จะคุมรสได้ดีกว่า',
  },
]

type Recipe = { name: string; emoji: string; items: string[]; tip?: string; link?: { href: string; label: string } }
const RECIPES: Recipe[] = [
  { name: 'อเมริกาโน่เย็น', emoji: '🧊', items: ['หัวเชื้อ cold brew 1 ส่วน', 'น้ำเปล่า 1 ส่วน', 'น้ำแข็งเต็มแก้ว'], tip: 'คลีนสุด เห็นรสกาแฟแท้ๆ ชัดเจน' },
  { name: 'ลาเต้สกัดเย็น', emoji: '🥛', items: ['หัวเชื้อ cold brew 1 ส่วน', 'นมสด 1 ส่วน', 'น้ำแข็ง'], tip: 'นุ่มละมุน เหมาะคนไม่ชอบขม ใส่ไซรัปวานิลลาได้' },
  { name: 'กาแฟน้ำผึ้ง (Honey Brew)', emoji: '🍯', items: ['หัวเชื้อ cold brew 1 ส่วน', 'นมหรือน้ำ 1 ส่วน', 'น้ำผึ้ง 1–2 ช้อน', 'น้ำแข็ง'], tip: 'หวานธรรมชาติ เข้ากับรส Honey ดีมาก', link: { href: '/product/HONEY', label: 'ดูรส Honey' } },
  { name: 'อเมริกาโน่ส้ม (Orange Brew)', emoji: '🍊', items: ['หัวเชื้อ cold brew 1 ส่วน', 'โซดา 1 ส่วน', 'น้ำส้มคั้น เล็กน้อย', 'น้ำแข็ง'], tip: 'สดชื่น เปรี้ยวซ่า เข้ากับรส Fruity', link: { href: '/product/FRUITY', label: 'ดูรส Fruity' } },
  { name: 'มอคค่า/โกโก้เย็น', emoji: '🍫', items: ['หัวเชื้อ cold brew 1 ส่วน', 'นมสด 1 ส่วน', 'ผงโกโก้หรือช็อกโกแลตไซรัป 1 ช้อน', 'น้ำแข็ง'], tip: 'เข้มเข้ากับรส Dark หรือ Nutty', link: { href: '/product/DARK', label: 'ดูรส Dark' } },
  { name: 'Dirty Coffee', emoji: '🖤', items: ['นมสดเย็น 1 ส่วน (ใส่แก้วก่อน)', 'เทหัวเชื้อ cold brew 1 ส่วนตามลงไปช้าๆ', 'ไม่ต้องคน ให้เลเยอร์สวย'], tip: 'ถ่ายคลิปสวย ตอนเทกาแฟไหลผ่านนม' },
  { name: 'Dirty Cola Brew', emoji: '🥤', items: ['โคล่าเย็น 3 ส่วน + น้ำแข็ง', 'เทหัวเชื้อ cold brew 1 ส่วนตามลงไป', 'ท็อปสวีทครีมถ้าชอบ'], tip: 'เมนูไวรัล ซ่า+ขมกลมกล่อม เหมาะทำคลิป' },
]

export default function ColdBrewRecipesPage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '7 สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน ง่ายๆ จากหัวเชื้อ (Cold Brew)',
    description: 'รวมสูตรเมนูกาแฟสกัดเย็นทำเองที่บ้านจากหัวเชื้อ cold brew พร้อมสัดส่วนชงง่าย',
    image: [`${SITE}/articles/cold-brew-recipes.jpg`],
    inLanguage: 'th-TH',
    datePublished: UPDATED,
    dateModified: UPDATED,
    author:    { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    publisher: { '@id': `${SITE}/#organization` },
    mainEntityOfPage: URL,
  }
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({
      '@type': 'Question', name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน', item: URL },
    ],
  }

  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }

  return (
    <>
      <Script id="ld-article-cbr" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Script id="ld-faq-cbr" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-cbr" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <span>สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน</span>
          </nav>

          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            7 สูตรเมนูกาแฟสกัดเย็น ทำเองที่บ้าน ง่ายๆ จากหัวเชื้อ
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>
            อัปเดตล่าสุด 30 พฤศจิกายน 2026 · โดย VeLA Cold Brew
          </p>

          <img
            src="/articles/cold-brew-recipes.jpg"
            alt="เมนูกาแฟสกัดเย็นทำเองที่บ้านจากหัวเชื้อ cold brew — อเมริกาโน่เย็น ลาเต้ และหัวเชื้อเข้มข้น VeLA"
            width={1200} height={675}
            style={{ width: '100%', height: 'auto', borderRadius: 16, margin: '0 0 28px', border: `1px solid ${C.line}` }}
          />

          <p>
            ข้อดีของ <strong>หัวเชื้อกาแฟสกัดเย็น (cold brew concentrate)</strong> คือชงเมนูคาเฟ่ที่บ้านได้ง่ายมาก
            ไม่ต้องมีเครื่องชงกาแฟ ไม่ต้องต้มน้ำ แค่เทผสมตามสัดส่วน รวม 7 สูตรยอดนิยมไว้ให้แล้ว ทำตามได้เลย
            (ถ้ายังไม่รู้จักหัวเชื้อคืออะไร อ่านก่อนได้ที่{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>Cold Brew Concentrate คืออะไร</Link>)
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>สัดส่วนพื้นฐานที่ควรจำ</h2>
          <p>
            หัวเชื้อ VeLA เข้มข้นกว่าทั่วไป สัดส่วนที่แนะนำคือ <strong>หัวเชื้อ 1 ส่วน : น้ำหรือนม 1 ส่วน (1:1)</strong> แล้วปรับตามชอบ
            "1 ส่วน" จะใช้ช้อน ถ้วยตวง หรือฝาขวดเป็นหน่วยก็ได้ ชอบเข้มลดน้ำ/นมลง ชอบอ่อนเพิ่มน้ำ/นม
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>7 สูตรเมนู ทำตามได้เลย</h2>
          {RECIPES.map((r, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 14, padding: '16px 18px', margin: '12px 0' }}>
              <p style={{ fontWeight: 800, fontSize: 18, margin: '0 0 8px' }}>{r.emoji} {i + 1}. {r.name}</p>
              <ul style={{ paddingLeft: 20, margin: '0 0 8px' }}>
                {r.items.map((it, j) => <li key={j}>{it}</li>)}
              </ul>
              {r.tip && <p style={{ margin: '0', color: C.muted, fontSize: 15 }}>💡 {r.tip}</p>}
              {r.link && (
                <p style={{ margin: '8px 0 0' }}>
                  <Link href={r.link.href} style={{ color: C.orange, fontWeight: 700, fontSize: 15 }}>{r.link.label} →</Link>
                </p>
              )}
            </div>
          ))}

          {/* เมนูเต็มพร้อมคลิป — ลิงก์ไปหน้าสูตรละเอียด (กัน orphan + ให้คนคลิกดูต่อ) */}
          <div style={{ background: '#fff', border: `2px solid ${C.orange}`, borderRadius: 16, padding: '18px 20px', margin: '28px 0 8px' }}>
            <p style={{ fontWeight: 800, fontSize: 17, margin: '0 0 6px' }}>🎬 เมนูพิเศษ พร้อมคลิปสอนทำ</p>
            <p style={{ margin: '0 0 12px', color: '#4a3a2c', fontSize: 15 }}>สูตรแบบละเอียดทีละขั้น พร้อมคลิปวิธีทำจากร้าน</p>
            <Link href="/dirty-cookie-cold-brew" style={{ color: C.orange, fontWeight: 800, fontSize: 16, textDecoration: 'none' }}>
              🍪 Dirty Cookie Cold Brew — ดูสูตรเต็ม →
            </Link>
          </div>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>เคล็ดลับให้อร่อยขึ้น</h2>
          <ul style={{ paddingLeft: 22, margin: '10px 0' }}>
            <li>ใส่น้ำแข็งเต็มแก้ว กาแฟจะไม่จืดเร็วเพราะหัวเชื้อเข้มพออยู่แล้ว</li>
            <li>อยากหวานแบบไม่ใส่น้ำตาล ใช้น้ำผึ้งหรือนมข้นจืดแทน</li>
            <li>เมนู Dirty เทหัวเชื้อช้าๆ ให้ไหลผ่านนม จะได้เลเยอร์สวย ถ่ายคลิปน่ากิน</li>
            <li>ชงทีละแก้วตอนจะดื่ม จะได้รสสดที่สุด</li>
          </ul>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          {/* CTA */}
          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '40px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากลองชงเมนูพวกนี้เอง?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>
              เริ่มจากหัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ผลิตสดทุกวัน — ส่งฟรีทั่วไทย
            </p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>
              เลือกซื้อกาแฟสกัดเย็น →
            </Link>
          </div>
        </article>
      </main>
    </>
  )
}
