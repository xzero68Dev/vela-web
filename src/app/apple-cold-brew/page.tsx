import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE  = 'https://velacoldbrew.com'
const URL   = `${SITE}/apple-cold-brew`
const IMG   = `${SITE}/recipes/apple-cold-brew.jpg`
const TTURL = 'https://www.tiktok.com/@velacoldbrew/video/7715747860230180097'
const TTID  = '7715747860230180097'
const UPDATED = '2026-12-22'

export const metadata: Metadata = {
  title: 'Apple Cold Brew สูตรกาแฟน้ำแอปเปิ้ลแยกชั้น ท็อปโคลด์โฟม เมนูคริสต์มาส',
  description:
    'สูตร Apple Cold Brew น้ำแอปเปิ้ลกับกาแฟสกัดเย็นแยกชั้นสวย ท็อปโคลด์โฟมวานิลลาโรยอบเชย ใช้แค่ 6 วัตถุดิบ ทำเองที่บ้านได้ใน 5 นาที เมนูต้อนรับคริสต์มาสจาก VeLA Cold Brew',
  keywords: ['apple cold brew', 'กาแฟน้ำแอปเปิ้ล', 'โคลด์บรูน้ำแอปเปิ้ล', 'เมนูกาแฟคริสต์มาส', 'กาแฟแยกชั้น', 'เมนูกาแฟสกัดเย็นทำเอง'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Apple Cold Brew — กาแฟน้ำแอปเปิ้ลแยกชั้น เมนูคริสต์มาส',
    description: 'น้ำแอปเปิ้ล + กาแฟสกัดเย็นแยกชั้นสวย ท็อปโคลด์โฟมวานิลลาอบเชย ทำเองใน 5 นาที',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: IMG, alt: 'Apple Cold Brew กาแฟน้ำแอปเปิ้ลแยกชั้น' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apple Cold Brew สูตรกาแฟน้ำแอปเปิ้ลแยกชั้น',
    description: 'น้ำแอปเปิ้ล + กาแฟสกัดเย็นแยกชั้น ท็อปโคลด์โฟมวานิลลาอบเชย',
    images: [IMG],
  },
}

const INGREDIENTS = [
  'วิปปิ้งครีม 20 ml',
  'นมสด 10 ml',
  'ไซรัปวานิลลา 1 ปั๊ม หรือ 10 ml',
  'น้ำแข็ง เต็มแก้ว',
  'น้ำแอปเปิ้ล 200 ml',
  'หัวเชื้อ VeLA Cold Brew รส Fruity 50 ml',
  'แอปเปิ้ลสดหั่นชิ้น 1 ชิ้น (แต่งหน้า)',
  'ผงอบเชย โรยเล็กน้อย (แต่งหน้า)',
]

const STEPS = [
  'หั่นแอปเปิ้ล — ผ่าแอปเปิ้ลแล้วหั่นเป็นชิ้นบางๆ เก็บไว้ 1 ชิ้นสำหรับแต่งหน้า',
  'ใส่ครีมและนม — เทวิปปิ้งครีม 20 ml และนมสด 10 ml ลงในแก้วผสม',
  'ใส่ไซรัปวานิลลา — เติมไซรัปวานิลลา 1 ปั๊ม หรือ 10 ml',
  'ตีโคลด์โฟม — ใช้เครื่องตีฟองนมตีจนครีมข้นขึ้นและเนียน แต่ยังเทไหลได้ช้าๆ',
  'ใส่น้ำแข็งและน้ำแอปเปิ้ล — ใส่น้ำแข็งเต็มแก้วเสิร์ฟ แล้วเทน้ำแอปเปิ้ล 200 ml',
  'เทโคลด์บรู — ค่อยๆ เทหัวเชื้อ VeLA Cold Brew รส Fruity 50 ml ลงบนน้ำแข็ง กาแฟจะลอยแยกชั้นอยู่เหนือน้ำแอปเปิ้ล',
  'เทโฟม — ค่อยๆ เทโคลด์โฟมลงด้านบนจนเป็นชั้นสีขาวหนา',
  'แต่งหน้า — วางแอปเปิ้ลที่หั่นไว้บนโฟม โรยผงอบเชยเล็กน้อย เสิร์ฟทันที',
]

const FAQ: { q: string; a: string }[] = [
  { q: 'Apple Cold Brew คืออะไร?', a: 'คือเมนูกาแฟสกัดเย็นแยกชั้น — น้ำแอปเปิ้ลหวานหอมอยู่ด้านล่าง กาแฟสกัดเย็นเข้มๆ ลอยอยู่ตรงกลาง และโคลด์โฟมวานิลลานุ่มๆ โรยอบเชยด้านบน แยกเป็น 3 ชั้นสวยเหมือนต้นคริสต์มาส จิบได้ทั้งความสดชื่นของแอปเปิ้ลและความเข้มของกาแฟ' },
  { q: 'ทำไมต้องใช้รส Fruity?', a: 'หัวเชื้อ VeLA รส Fruity มีโทนผลไม้เปรี้ยวสดใส เข้ากับน้ำแอปเปิ้ลได้ลงตัว ทำให้เมนูสดชื่นเป็นธรรมชาติ ถ้าไม่มีใช้ Original แทนได้ รสจะกลมขึ้นแต่ยังอร่อย' },
  { q: 'ทำให้แยกชั้นสวยยังไง?', a: 'เคล็ดคือเทช้าๆ ให้ของเหลวค่อยๆ ไหลผ่านน้ำแข็ง น้ำแอปเปิ้ลหนาแน่นกว่าจะอยู่ล่าง กาแฟลอยกลาง และโฟมเบาสุดอยู่บน เทกาแฟและโฟมผ่านหลังช้อนหรือชิดผิวน้ำแข็งจะยิ่งแยกชั้นชัด' },
  { q: 'ไม่มีเครื่องตีฟองนมทำได้ไหม?', a: 'ได้ ใส่วิปปิ้งครีม นม และไซรัปในขวดมีฝาแล้วเขย่าแรงๆ ประมาณ 30 วินาทีแทนการตีได้ แต่โฟมจะเนื้อหยาบกว่าใช้เครื่องตีเล็กน้อย' },
  { q: '1 แก้วใช้เวลานานไหม?', a: 'ไม่ถึง 5 นาที ใช้แค่ 6 วัตถุดิบหลักกับหัวเชื้อ VeLA Cold Brew ก็ทำเมนูคาเฟ่สวยๆ เองที่บ้านได้' },
]

export default function AppleColdBrewPage() {
  const recipeLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Apple Cold Brew',
    image: [IMG],
    description: 'กาแฟน้ำแอปเปิ้ลแยกชั้นสวย ท็อปโคลด์โฟมวานิลลาโรยอบเชย ทำเองที่บ้านได้ใน 5 นาที',
    author: { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    datePublished: UPDATED,
    inLanguage: 'th-TH',
    recipeCategory: 'เครื่องดื่ม',
    recipeCuisine: 'คาเฟ่',
    keywords: 'apple cold brew, กาแฟน้ำแอปเปิ้ล, เมนูกาแฟคริสต์มาส, กาแฟแยกชั้น',
    prepTime: 'PT5M',
    totalTime: 'PT5M',
    recipeYield: '1 แก้ว',
    recipeIngredient: INGREDIENTS,
    recipeInstructions: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    video: {
      '@type': 'VideoObject',
      name: 'วิธีทำ Apple Cold Brew',
      description: 'คลิปสอนทำ Apple Cold Brew กาแฟน้ำแอปเปิ้ลแยกชั้น ท็อปโคลด์โฟมวานิลลาอบเชย จาก VeLA Cold Brew',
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
      { '@type': 'ListItem', position: 3, name: 'Apple Cold Brew', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-recipe-apple" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeLd) }} />
      <Script id="ld-faq-apple" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-apple" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* TikTok embed script */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.muted }}>เมนูกาแฟสกัดเย็น</Link> › <span>Apple Cold Brew</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            Apple Cold Brew สูตรกาแฟน้ำแอปเปิ้ลแยกชั้น ท็อปโคลด์โฟม เมนูคริสต์มาส
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>อัปเดตล่าสุด 22 ธันวาคม 2026 · โดย VeLA Cold Brew · ทำได้ 1 แก้ว · ใช้เวลา ~5 นาที</p>

          {/* รูปปก */}
          <img src="/recipes/apple-cold-brew.jpg" alt="Apple Cold Brew กาแฟน้ำแอปเปิ้ลแยกชั้น ท็อปโคลด์โฟมวานิลลาอบเชย เมนูคริสต์มาส"
            style={{ display: 'block', width: '100%', maxWidth: 360, height: 'auto', borderRadius: 16, margin: '0 auto 24px', border: `1px solid ${C.line}` }} />

          <p>
            <strong>Apple Cold Brew</strong> คือน้ำแอปเปิ้ลหวานหอมที่ด้านล่าง กาแฟสกัดเย็นเข้มๆ ลอยอยู่ตรงกลาง
            และโคลด์โฟมวานิลลานุ่มๆ โรยอบเชยด้านบน แยกเป็น 3 ชั้นสวยเหมือนต้นคริสต์มาส จิบแล้วได้ทั้งความสดชื่น
            ของแอปเปิ้ลและความเข้มของกาแฟ ทำได้ 1 แก้วในไม่ถึง 5 นาที แค่มี{' '}
            <Link href="/" style={{ color: C.orange, fontWeight: 700 }}>VeLA Cold Brew</Link>{' '}
            กับเครื่องตีฟองนมแบบมือถือ
          </p>

          {/* คลิป TikTok */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '32px 0 12px' }}>ดูคลิปวิธีทำ</h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 8px' }}>
            <blockquote className="tiktok-embed" cite={TTURL} data-video-id={TTID}
              style={{ maxWidth: 605, minWidth: 288, margin: 0 }}>
              <section>
                <a target="_blank" rel="noopener noreferrer" href={TTURL}>ดูคลิป Apple Cold Brew บน TikTok @velacoldbrew</a>
              </section>
            </blockquote>
          </div>

          {/* ส่วนผสม */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ส่วนผสม (1 แก้ว)</h2>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>วัตถุดิบ</th><th style={th}>ปริมาณ</th></tr></thead>
              <tbody>
                <tr><td style={td}>วิปปิ้งครีม</td><td style={td}>20 ml</td></tr>
                <tr><td style={td}>นมสด</td><td style={td}>10 ml</td></tr>
                <tr><td style={td}>ไซรัปวานิลลา</td><td style={td}>1 ปั๊ม หรือ 10 ml</td></tr>
                <tr><td style={td}>น้ำแข็ง</td><td style={td}>เต็มแก้ว</td></tr>
                <tr><td style={td}>น้ำแอปเปิ้ล</td><td style={td}>200 ml</td></tr>
                <tr><td style={td}><Link href="/product/FRUITY" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew รส Fruity</Link></td><td style={td}>50 ml</td></tr>
                <tr><td style={td}>แอปเปิ้ลสดหั่นชิ้น + ผงอบเชย</td><td style={td}>แต่งหน้า</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, color: C.muted }}>อุปกรณ์: มีด เขียง · แก้วตวงหรือแก้วผสม · เครื่องตีฟองนมแบบมือถือ · แก้วเสิร์ฟใส (เห็นชั้นสี)</p>

          {/* วิธีทำ */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>วิธีทำ</h2>
          <ol style={{ paddingLeft: 22, margin: 0 }}>
            {STEPS.map((s, i) => (
              <li key={i} style={{ margin: '0 0 10px' }}>{s}</li>
            ))}
          </ol>

          {/* เคล็ดลับ */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>เคล็ดลับให้แยกชั้นสวย</h2>
          <ul style={{ paddingLeft: 22, margin: 0 }}>
            <li style={{ marginBottom: 8 }}>เทกาแฟและโฟมช้าๆ ผ่านหลังช้อนหรือชิดผิวน้ำแข็ง จะได้ชั้นแยกชัดไม่ผสมกัน</li>
            <li style={{ marginBottom: 8 }}>ใช้แก้วใสจะเห็นชั้นสีสวยที่สุด เหมาะถ่ายลงโซเชียลช่วงเทศกาล</li>
            <li style={{ marginBottom: 8 }}>โฟมตีให้แน่นแต่ยังไหลได้ ถ้าตีแข็งเกินจะไม่เรียบ</li>
            <li style={{ marginBottom: 8 }}>ชอบเปรี้ยวสดใสใช้รส <Link href="/product/FRUITY" style={{ color: C.orange, fontWeight: 700 }}>Fruity</Link> ชอบกลมนุ่มใช้ <Link href="/product/ORIGINAL" style={{ color: C.orange, fontWeight: 700 }}>Original</Link> แทนได้</li>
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
            หรือ{' '}
            <Link href="/dirty-cookie-cold-brew" style={{ color: C.orange, fontWeight: 700 }}>Dirty Cookie Cold Brew</Link>{' '}
            และอ่าน{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อกาแฟสกัดเย็นคืออะไร</Link>
          </p>

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '32px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากทำ Apple Cold Brew ที่บ้าน?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA รส Fruity โทนผลไม้สดใส เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ผลิตสดทุกวัน — ส่งฟรีทั่วไทย</p>
            <Link href="/product/FRUITY" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อรส Fruity →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
