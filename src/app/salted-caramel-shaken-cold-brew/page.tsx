import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/salted-caramel-shaken-cold-brew`
const IMG  = `${SITE}/recipes/salted-caramel-shaken-cold-brew.jpg`
const TTURL = 'https://www.tiktok.com/@velacoldbrew/video/7723542979851341064'
const TTID  = '7723542979851341064'
const UPDATED = '2026-12-28'

export const metadata: Metadata = {
  title: 'Salted Caramel Shaken Cold Brew สูตรกาแฟสกัดเย็นคาราเมลเค็ม เขย่าฟองนุ่ม ทำเองใน 3 นาที',
  description:
    'สูตร Salted Caramel Shaken Cold Brew กาแฟสกัดเย็นรส Honey เขย่ากับคาราเมลไซรัปและเกลือนิดหน่อยจนฟองนุ่ม เทนมตามให้ไหลเป็นลาย หวานเค็มกลมกล่อม ใช้แค่ 5 วัตถุดิบ ทำเองใน 3 นาที',
  keywords: ['salted caramel cold brew', 'กาแฟสกัดเย็นคาราเมลเค็ม', 'shaken cold brew', 'กาแฟเขย่า', 'เมนูกาแฟสกัดเย็นทำเอง', 'กาแฟสกัดเย็น'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Salted Caramel Shaken Cold Brew — กาแฟสกัดเย็นคาราเมลเค็มแบบเขย่า',
    description: 'เขย่ากาแฟสกัดเย็นกับคาราเมล + เกลือจนฟองนุ่ม เทนมเป็นลาย หวานเค็มกลมกล่อม',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: IMG, alt: 'Salted Caramel Shaken Cold Brew กาแฟสกัดเย็นคาราเมลเค็ม' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salted Caramel Shaken Cold Brew สูตรกาแฟสกัดเย็นคาราเมลเค็ม',
    description: 'เขย่ากาแฟสกัดเย็นกับคาราเมล + เกลือจนฟองนุ่ม หวานเค็มกลมกล่อม',
    images: [IMG],
  },
}

const INGREDIENTS = [
  'คาราเมลไซรัป 10 ml',
  'เกลือ นิดหน่อย (a pinch)',
  'หัวเชื้อ VeLA Cold Brew Concentrate รส Honey 120 ml',
  'นม (ชนิดที่ชอบ) 80 ml',
  'น้ำแข็ง เต็มแก้ว',
]

const STEPS = [
  'ใส่คาราเมลไซรัป — เทคาราเมลไซรัป 10 ml ลงในแก้วตวง',
  'ใส่เกลือ — โรยเกลือนิดหน่อย (ละลายกับไซรัปก่อนจะกระจายตัวทั่วกว่า)',
  'เทกาแฟ — เทหัวเชื้อ VeLA Cold Brew รส Honey 120 ml ลงไป',
  'ใส่เชคเกอร์ — เทส่วนผสมทั้งหมดลงเชคเกอร์ ปิดฝาให้แน่น',
  'เขย่า — เขย่าแรงๆ จนเข้ากันและเกิดฟองละเอียดด้านบน',
  'เทลงแก้ว — ใส่น้ำแข็งเต็มแก้ว แล้วเทกาแฟที่เขย่าแล้วลงไป',
  'เทนม — เทนมที่ชอบ 80 ml ลงด้านบน ให้ไหลเป็นลายผสมกับกาแฟ เสิร์ฟทันที',
]

const FAQ: { q: string; a: string }[] = [
  { q: 'Shaken cold brew คืออะไร ต่างจาก cold brew ธรรมดายังไง?', a: 'Shaken cold brew คือกาแฟสกัดเย็นที่นำไปเขย่าในเชคเกอร์จนเกิดฟองละเอียด เนื้อสัมผัสเบาและนุ่มกว่าการคนธรรมดา — Salted Caramel Shaken Cold Brew คือสูตรที่เขย่ากาแฟกับคาราเมลไซรัปและเกลือเล็กน้อย ให้รสหวานเค็มตัดกับความเข้มของกาแฟ' },
  { q: 'ทำไมต้องใส่เกลือในกาแฟคาราเมล?', a: 'เกลือปริมาณนิดเดียวช่วยตัดความหวานและทำให้รสคาราเมลชัดขึ้น ได้รสหวานเค็มแบบ salted caramel ใส่แค่ปลายช้อนพอ มากไปจะกลบรสคาราเมล' },
  { q: 'ใช้รสอื่นแทน Honey ได้ไหม?', a: 'ได้ แต่รส Honey ให้ความหอมละมุนหวานปลายที่เข้ากับคาราเมลที่สุด ถ้าชอบเข้มลองใช้ Original หรือ Dark แทนได้' },
  { q: 'ไม่มีเชคเกอร์ทำได้ไหม?', a: 'ได้ ใช้ขวดหรือกระปุกมีฝาเขย่าแทนได้ ขอแค่ปิดฝาแน่นๆ แล้วเขย่าให้เกิดฟอง' },
]

export default function SaltedCaramelShakenColdBrewPage() {
  const recipeLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Salted Caramel Shaken Cold Brew',
    image: [IMG],
    description: 'กาแฟสกัดเย็นรส Honey เขย่ากับคาราเมลไซรัปและเกลือนิดหน่อยจนฟองนุ่ม เทนมเป็นลาย หวานเค็มกลมกล่อม ทำเองใน 3 นาที',
    author: { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    datePublished: UPDATED,
    inLanguage: 'th-TH',
    recipeCategory: 'เครื่องดื่ม',
    recipeCuisine: 'คาเฟ่',
    keywords: 'salted caramel cold brew, กาแฟสกัดเย็นคาราเมลเค็ม, shaken cold brew, เมนูกาแฟสกัดเย็นทำเอง',
    prepTime: 'PT3M',
    totalTime: 'PT3M',
    recipeYield: '1 แก้ว',
    recipeIngredient: INGREDIENTS,
    recipeInstructions: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    video: {
      '@type': 'VideoObject',
      name: 'วิธีทำ Salted Caramel Shaken Cold Brew',
      description: 'คลิปสอนทำ Salted Caramel Shaken Cold Brew กาแฟสกัดเย็นคาราเมลเค็มแบบเขย่า จาก VeLA Cold Brew',
      thumbnailUrl: [IMG],
      contentUrl: TTURL,
      embedUrl: TTURL,
      uploadDate: UPDATED,
      duration: 'PT40S',
    },
  }
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'เมนูกาแฟสกัดเย็น', item: `${SITE}/cold-brew-recipes` },
      { '@type': 'ListItem', position: 3, name: 'Salted Caramel Shaken Cold Brew', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-recipe-saltedcaramel" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeLd) }} />
      <Script id="ld-faq-saltedcaramel" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-saltedcaramel" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* TikTok embed script */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.muted }}>เมนูกาแฟสกัดเย็น</Link> › <span>Salted Caramel Shaken Cold Brew</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            Salted Caramel Shaken Cold Brew — สูตรกาแฟสกัดเย็นคาราเมลเค็มแบบเขย่า
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>อัปเดตล่าสุด 28 ธันวาคม 2026 · โดย VeLA Cold Brew · ทำได้ 1 แก้ว · ใช้เวลา ~3 นาที</p>

          {/* รูปปก */}
          <img src="/recipes/salted-caramel-shaken-cold-brew.jpg" alt="Salted Caramel Shaken Cold Brew กาแฟสกัดเย็นคาราเมลเค็มแบบเขย่า เทนมเป็นลาย"
            style={{ display: 'block', width: '100%', maxWidth: 360, height: 'auto', borderRadius: 16, margin: '0 auto 24px', border: `1px solid ${C.line}` }} />

          <p>
            <strong>Shaken cold brew</strong> คือกาแฟสกัดเย็นที่นำไปเขย่าในเชคเกอร์จนเกิดฟองละเอียด เนื้อสัมผัสเบาและนุ่มกว่าการคนธรรมดา —{' '}
            <strong>Salted Caramel Shaken Cold Brew</strong> คือสูตรที่เขย่ากาแฟสกัดเย็นรส Honey กับคาราเมลไซรัปและเกลือเล็กน้อย
            ให้รสหวานเค็มตัดกับความเข้มของกาแฟ เทลงแก้วน้ำแข็งแล้วราดนมตามให้ไหลเป็นลายสวย ทำได้ 1 แก้วในไม่ถึง 3 นาที แค่มี{' '}
            <Link href="/product/HONEY" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew รส Honey</Link>{' '}
            กับเชคเกอร์
          </p>

          {/* คลิป TikTok */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '32px 0 12px' }}>ดูคลิปวิธีทำ</h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 8px' }}>
            <blockquote className="tiktok-embed" cite={TTURL} data-video-id={TTID}
              style={{ maxWidth: 605, minWidth: 288, margin: 0 }}>
              <section>
                <a target="_blank" rel="noopener noreferrer" href={TTURL}>ดูคลิป Salted Caramel Shaken Cold Brew บน TikTok @velacoldbrew</a>
              </section>
            </blockquote>
          </div>

          {/* ส่วนผสม */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ส่วนผสม (1 แก้ว)</h2>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>วัตถุดิบ</th><th style={th}>ปริมาณ</th></tr></thead>
              <tbody>
                <tr><td style={td}>คาราเมลไซรัป</td><td style={td}>10 ml</td></tr>
                <tr><td style={td}>เกลือ</td><td style={td}>นิดหน่อย (a pinch)</td></tr>
                <tr><td style={td}><Link href="/product/HONEY" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew รส Honey</Link></td><td style={td}>120 ml</td></tr>
                <tr><td style={td}>นม (ชนิดที่ชอบ)</td><td style={td}>80 ml</td></tr>
                <tr><td style={td}>น้ำแข็ง</td><td style={td}>เต็มแก้ว</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, color: C.muted }}>อุปกรณ์: แก้วตวง · เชคเกอร์ (หรือขวดมีฝา) · แก้วเสิร์ฟใส</p>

          {/* วิธีทำ */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>วิธีทำ</h2>
          <ol style={{ paddingLeft: 22, margin: 0 }}>
            {STEPS.map((s, i) => (
              <li key={i} style={{ margin: '0 0 10px' }}>{s}</li>
            ))}
          </ol>

          {/* เคล็ดลับ */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>เคล็ดลับให้อร่อยเหมือนร้าน</h2>
          <ul style={{ paddingLeft: 22, margin: 0 }}>
            <li style={{ marginBottom: 8 }}>เกลือแค่ปลายช้อนพอ ใส่มากไปจะกลบรสคาราเมล</li>
            <li style={{ marginBottom: 8 }}>ละลายเกลือกับไซรัปก่อนเทกาแฟ จะกระจายตัวทั่วกว่า</li>
            <li style={{ marginBottom: 8 }}>ไม่มีเชคเกอร์ ใช้ขวดหรือกระปุกมีฝาเขย่าแทนได้</li>
            <li style={{ marginBottom: 8 }}>อยากได้ลายสวย เทนมช้าๆ ลงบนน้ำแข็ง</li>
          </ul>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          <p style={{ marginTop: 28 }}>
            อยากลองเมนูอื่นอีก? ดู{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.orange, fontWeight: 700 }}>เมนูกาแฟสกัดเย็นทำเอง</Link>{' '}
            หรืออ่าน{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อกาแฟสกัดเย็นคืออะไร</Link>
          </p>

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '32px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากทำ Salted Caramel ที่บ้าน?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA รส Honey หอมละมุนหวานปลาย เข้ากับคาราเมล · สกัดเย็นกว่า 20 ชม. ผลิตสดทุกวันจากภูเก็ต — ส่งฟรีทั่วไทย</p>
            <Link href="/product/HONEY" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อรส Honey →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
