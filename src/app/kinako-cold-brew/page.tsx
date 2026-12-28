import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE  = 'https://velacoldbrew.com'
const URL   = `${SITE}/kinako-cold-brew`
const IMG   = `${SITE}/recipes/kinako-cold-brew.jpg`
const TTURL = 'https://www.tiktok.com/@velacoldbrew/video/7714728394377809159'
const TTID  = '7714728394377809159'
const UPDATED = '2026-12-28'

export const metadata: Metadata = {
  title: 'Kinako Cold Brew สูตรกาแฟสกัดเย็นนมถั่วเหลืองคั่ว (คินาโกะ) ท็อปโฟมนุ่ม ทำเองใน 5 นาที',
  description:
    'สูตร Kinako Cold Brew กาแฟสกัดเย็นกับนมผงถั่วเหลืองคั่ว (คินาโกะ) หอมถั่ว หวานน้ำตาลทรายแดง ท็อปโฟมวิปครีมนุ่ม ใช้หัวเชื้อ VeLA Cold Brew 80 ml ทำเองที่บ้านได้ใน 5 นาที',
  keywords: ['kinako cold brew', 'กาแฟสกัดเย็นนมถั่วเหลือง', 'คินาโกะ ลาเต้', 'กาแฟผงถั่วเหลืองคั่ว', 'เมนูกาแฟสกัดเย็นทำเอง', 'กาแฟสกัดเย็น'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Kinako Cold Brew — กาแฟสกัดเย็นนมถั่วเหลืองคั่ว หอมถั่ว ฟองนุ่ม',
    description: 'กาแฟสกัดเย็น + นมผงถั่วเหลืองคั่ว (คินาโกะ) ท็อปโฟมนุ่ม ทำเองใน 5 นาที',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: IMG, alt: 'Kinako Cold Brew กาแฟสกัดเย็นนมถั่วเหลืองคั่ว' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kinako Cold Brew สูตรกาแฟสกัดเย็นนมถั่วเหลืองคั่ว',
    description: 'กาแฟสกัดเย็น + นมผงถั่วเหลืองคั่ว หอมถั่ว ฟองนุ่ม',
    images: [IMG],
  },
}

const INGREDIENTS = [
  'ผงถั่วเหลืองคั่วบด (คินาโกะ) 5 กรัม',
  'นมสด 120 ml',
  'น้ำตาลทรายแดง 5 กรัม',
  'วิปปิ้งครีม 30 ml (ตีกับนมถั่วเหลืองคั่วที่แบ่งไว้ 20 ml ทำโฟม)',
  'น้ำแข็ง เต็มแก้ว',
  'หัวเชื้อ VeLA Cold Brew Concentrate 80 ml',
  'ผงถั่วเหลืองคั่วบด โรยหน้าเล็กน้อย',
]

const STEPS = [
  'ใส่ผงถั่วเหลือง — ตักผงถั่วเหลืองคั่วบด 5 กรัม ลงในแก้วผสม',
  'เทนมสด — เทนมสด 120 ml ลงไป',
  'ใส่น้ำตาล — เติมน้ำตาลทรายแดง 5 กรัม',
  'ตีให้เข้ากัน — ใช้เครื่องตีฟองนมตีจนผงถั่วเหลืองและน้ำตาลละลายเข้ากับนม ได้นมถั่วเหลืองคั่ว',
  'แบ่งนมสำหรับทำโฟม — แบ่งนมถั่วเหลืองคั่ว 20 ml ใส่เหยือกเล็ก',
  'ใส่วิปปิ้งครีม — เทวิปปิ้งครีม 30 ml ลงในเหยือกเดียวกัน',
  'ตีโฟม — ตีจนครีมข้นและเนียน ยังเทไหลได้ช้าๆ',
  'เตรียมแก้ว — ใส่น้ำแข็งเต็มแก้ว แล้วเทนมถั่วเหลืองคั่วที่เหลือ (ประมาณ 100 ml) ลงไป',
  'เทกาแฟ — ค่อยๆ เทหัวเชื้อ VeLA Cold Brew 80 ml ลงบนน้ำแข็ง จะได้ชั้นกาแฟลอยบนนม',
  'เทโฟม — ค่อยๆ เทโฟมลงด้านบนจนเป็นชั้นหนา',
  'แต่งหน้า — โรยผงถั่วเหลืองคั่วเล็กน้อย คนก่อนดื่มหรือจิบเป็นชั้นก็ได้',
]

const FAQ: { q: string; a: string }[] = [
  { q: 'คินาโกะ (Kinako) คืออะไร?', a: 'คินาโกะคือผงถั่วเหลืองคั่วบดแบบญี่ปุ่น กลิ่นหอมคล้ายถั่วคั่ว นิยมใช้ในขนมและเครื่องดื่ม Kinako Cold Brew คือกาแฟสกัดเย็นที่ผสมกับนมผงถั่วเหลืองคั่ว ได้รสหอมถั่ว หวานนวล ตัดกับความเข้มของกาแฟ' },
  { q: 'ใช้นมถั่วเหลืองแทนนมสดได้ไหม?', a: 'ได้ จะได้รสถั่วเข้มขึ้นและเบาลง แต่โฟมอาจไม่แน่นเท่าใช้นมวัวกับวิปครีม (ยังไม่ได้ทดสอบกับสูตรนี้)' },
  { q: 'หาผงถั่วเหลืองคั่วได้ที่ไหน?', a: 'มีขายตามร้านเบเกอรี่ ร้านวัตถุดิบญี่ปุ่น หรือร้านออนไลน์ มองหาคำว่า "ผงถั่วเหลืองคั่ว" หรือ "kinako"' },
  { q: 'ไม่มีเครื่องตีฟองนมทำได้ไหม?', a: 'ได้ ใส่ส่วนผสมในขวดมีฝาแล้วเขย่าแรงๆ แทนได้ แต่โฟมจะเนื้อหยาบกว่าใช้เครื่องตีเล็กน้อย' },
]

export default function KinakoColdBrewPage() {
  const recipeLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Kinako Cold Brew',
    image: [IMG],
    description: 'กาแฟสกัดเย็นกับนมผงถั่วเหลืองคั่ว (คินาโกะ) หอมถั่ว ท็อปโฟมวิปครีมนุ่ม ทำเองที่บ้านได้ใน 5 นาที',
    author: { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    datePublished: UPDATED,
    inLanguage: 'th-TH',
    recipeCategory: 'เครื่องดื่ม',
    recipeCuisine: 'คาเฟ่',
    keywords: 'kinako cold brew, กาแฟสกัดเย็นนมถั่วเหลือง, คินาโกะ ลาเต้, เมนูกาแฟสกัดเย็นทำเอง',
    prepTime: 'PT5M',
    totalTime: 'PT5M',
    recipeYield: '1 แก้ว',
    recipeIngredient: INGREDIENTS,
    recipeInstructions: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    video: {
      '@type': 'VideoObject',
      name: 'วิธีทำ Kinako Cold Brew',
      description: 'คลิปสอนทำ Kinako Cold Brew กาแฟสกัดเย็นนมถั่วเหลืองคั่ว ท็อปโฟมนุ่ม จาก VeLA Cold Brew',
      thumbnailUrl: [IMG],
      contentUrl: TTURL,
      embedUrl: TTURL,
      uploadDate: UPDATED,
      duration: 'PT60S',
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
      { '@type': 'ListItem', position: 3, name: 'Kinako Cold Brew', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-recipe-kinako" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeLd) }} />
      <Script id="ld-faq-kinako" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-kinako" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* TikTok embed script */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.muted }}>เมนูกาแฟสกัดเย็น</Link> › <span>Kinako Cold Brew</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            Kinako Cold Brew — สูตรกาแฟสกัดเย็นนมผงถั่วเหลืองคั่ว หอมถั่ว ฟองนุ่ม
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>อัปเดตล่าสุด 28 ธันวาคม 2026 · โดย VeLA Cold Brew · ทำได้ 1 แก้ว · ใช้เวลา ~5 นาที</p>

          {/* รูปปก */}
          <img src="/recipes/kinako-cold-brew.jpg" alt="Kinako Cold Brew กาแฟสกัดเย็นนมผงถั่วเหลืองคั่ว ท็อปโฟมนุ่ม"
            style={{ display: 'block', width: '100%', maxWidth: 360, height: 'auto', borderRadius: 16, margin: '0 auto 24px', border: `1px solid ${C.line}` }} />

          <p>
            <strong>Kinako (คินาโกะ)</strong> คือผงถั่วเหลืองคั่วบดแบบญี่ปุ่น ให้กลิ่นหอมคล้ายถั่วคั่ว —{' '}
            <strong>Kinako Cold Brew</strong> คือกาแฟสกัดเย็นที่ผสมกับนมผงถั่วเหลืองคั่ว ได้รสหอมถั่ว หวานนวล
            ตัดกับความเข้มของกาแฟ ปิดหน้าด้วยโฟมวิปครีมนุ่มๆ โรยผงถั่วเหลืองหอมๆ ทำได้ 1 แก้วในไม่ถึง 5 นาที
            แค่มี{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew</Link>{' '}
            กับเครื่องตีฟองนมแบบมือถือ
          </p>

          {/* คลิป TikTok */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '32px 0 12px' }}>ดูคลิปวิธีทำ</h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 8px' }}>
            <blockquote className="tiktok-embed" cite={TTURL} data-video-id={TTID}
              style={{ maxWidth: 605, minWidth: 288, margin: 0 }}>
              <section>
                <a target="_blank" rel="noopener noreferrer" href={TTURL}>ดูคลิป Kinako Cold Brew บน TikTok @velacoldbrew</a>
              </section>
            </blockquote>
          </div>

          {/* ส่วนผสม */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ส่วนผสม (1 แก้ว)</h2>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>วัตถุดิบ</th><th style={th}>ปริมาณ</th></tr></thead>
              <tbody>
                <tr><td style={td}>ผงถั่วเหลืองคั่วบด (คินาโกะ)</td><td style={td}>5 กรัม</td></tr>
                <tr><td style={td}>นมสด</td><td style={td}>120 ml</td></tr>
                <tr><td style={td}>น้ำตาลทรายแดง</td><td style={td}>5 กรัม</td></tr>
                <tr><td style={td}>วิปปิ้งครีม</td><td style={td}>30 ml</td></tr>
                <tr><td style={td}>น้ำแข็ง</td><td style={td}>เต็มแก้ว</td></tr>
                <tr><td style={td}><Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew</Link></td><td style={td}>80 ml</td></tr>
                <tr><td style={td}>ผงถั่วเหลืองคั่ว (โรยหน้า)</td><td style={td}>เล็กน้อย</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, color: C.muted }}>อุปกรณ์: แก้วตวง/แก้วผสม · เหยือกเล็ก · เครื่องตีฟองนมแบบมือถือ · ช้อน · แก้วเสิร์ฟใส</p>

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
            <li style={{ marginBottom: 8 }}>ตีนมกับผงถั่วเหลืองให้นานพอ ผงจะได้ไม่จับตัวเป็นก้อนที่ก้นแก้ว</li>
            <li style={{ marginBottom: 8 }}>ใช้น้ำตาลทรายแดงจะได้กลิ่นคาราเมลเข้ากับถั่วคั่วกว่าน้ำตาลทรายขาว · ชอบหวานน้อยลดเหลือ 2–3 กรัมได้</li>
            <li style={{ marginBottom: 8 }}>แบ่งนมถั่วเหลืองไปผสมในโฟมด้วย โฟมจะมีกลิ่นถั่วเหมือนกันทั้งแก้ว</li>
            <li style={{ marginBottom: 8 }}>เทกาแฟช้าๆ ผ่านก้อนน้ำแข็ง จะเห็นชั้นสีสวย</li>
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
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากทำ Kinako Cold Brew ที่บ้าน?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อกาแฟสกัดเย็นเข้มข้น สกัดเย็นกว่า 20 ชม. ผลิตสดทุกวันจากภูเก็ต ไม่มีน้ำตาล ไม่ใส่วัตถุกันเสีย — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
