import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE  = 'https://velacoldbrew.com'
const URL   = `${SITE}/dirty-cookie-cold-brew`
const IMG   = `${SITE}/recipes/dirty-cookie-cover.jpg`
const TTURL = 'https://www.tiktok.com/@velacoldbrew/video/7716803635425922356'
const TTID  = '7716803635425922356'
const UPDATED = '2026-12-14'

export const metadata: Metadata = {
  title: 'Dirty Cookie Cold Brew สูตรโคลด์บรูท็อปโคลด์โฟมนมคุกกี้ ทำเองใน 5 นาที',
  description:
    'สูตร Dirty Cookie Cold Brew โคลด์บรูเข้มๆ ท็อปโคลด์โฟมนมคุกกี้แอนด์ครีม ใช้วัตถุดิบ 6 อย่าง ทำเองที่บ้านได้ในไม่ถึง 5 นาที พร้อมคลิปวิธีทำจาก VeLA Cold Brew',
  keywords: ['dirty cookie cold brew', 'สูตรโคลด์บรูคุกกี้', 'cold foam คุกกี้', 'เมนูกาแฟสกัดเย็นทำเองที่บ้าน', 'โคลด์โฟมคุกกี้', 'เมนูกาแฟคุกกี้'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Dirty Cookie Cold Brew — โคลด์บรูท็อปโคลด์โฟมนมคุกกี้',
    description: 'โคลด์บรูเข้มๆ ท็อปโคลด์โฟมนมคุกกี้แอนด์ครีม ทำเองใน 5 นาที',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: IMG, alt: 'Dirty Cookie Cold Brew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dirty Cookie Cold Brew สูตรทำเอง 5 นาที',
    description: 'โคลด์บรูท็อปโคลด์โฟมนมคุกกี้แอนด์ครีม',
    images: [IMG],
  },
}

const INGREDIENTS = [
  'คุกกี้แซนด์วิชช็อกโกแลตไส้ครีม 2 ชิ้น (แยกไส้ครีมกับตัวคุกกี้)',
  'วิปปิ้งครีม 30 ml',
  'นม (ชนิดใดก็ได้) 20 ml',
  'ไซรัปวานิลลา 10 ml',
  'น้ำแข็ง เต็มแก้ว',
  'หัวเชื้อ VeLA Cold Brew (รสที่ชอบ) 150 ml — ใช้แบบเข้มข้น ไม่ผสมน้ำ',
]

const STEPS = [
  'แยกไส้ครีม — บิดคุกกี้ออกเป็นสองฝั่ง ขูดไส้ครีมลงในถ้วยผสม (ไส้ครีมให้รสวานิลลาครีมกับโฟม)',
  'ใส่วิปปิ้งครีมและนม — เทวิปปิ้งครีม 30 ml และนม 20 ml ลงในถ้วยเดียวกับไส้ครีม',
  'บดคุกกี้ — ใส่ตัวคุกกี้ช็อกโกแลตในถ้วยแยก ใช้ไม้ตำบดจนละเอียด ตักครึ่งหนึ่งใส่ลงในถ้วยครีม เก็บอีกครึ่งไว้โรยหน้า',
  'ตีโคลด์โฟม — ใช้เครื่องตีฟองนมตีจนครีมข้นขึ้นและเนียน แต่ยังเทไหลได้ช้าๆ ไม่ต้องตีจนตั้งยอด',
  'เตรียมแก้วกาแฟ — ใส่ไซรัปวานิลลา 10 ml ที่ก้นแก้ว เติมน้ำแข็งเต็มแก้ว แล้วเทหัวเชื้อ VeLA Cold Brew (เข้มข้น) 150 ml',
  'เทโฟมคุกกี้ — ค่อยๆ เทโคลด์โฟมคุกกี้ลงบนผิวกาแฟ ให้เกิดชั้นสีครีมหนาอยู่ด้านบน',
  'โรยหน้าและเสิร์ฟ — โรยคุกกี้บดที่เหลือบนโฟม เสิร์ฟทันที จิบเป็นชั้นๆ หรือคนให้เข้ากันก่อนดื่มก็ได้',
]

const FAQ: { q: string; a: string }[] = [
  { q: 'Dirty Cookie Cold Brew คืออะไร?', a: 'คือกาแฟสกัดเย็น (cold brew) ที่ท็อปด้วยโคลด์โฟมนมผสมคุกกี้ไส้ครีม ได้รสคุกกี้แอนด์ครีมนุ่มๆ คู่กับกาแฟสกัดเย็นที่ละมุนไม่เปรี้ยว จิบแรกเจอฟองนมรสคุกกี้ ตามด้วยกาแฟเข้มๆ ด้านล่าง' },
  { q: 'ไม่มีเครื่องตีฟองนมทำได้ไหม?', a: 'ได้ ใส่ไส้ครีม วิปปิ้งครีม และนมลงในขวดมีฝา แล้วเขย่าแรงๆ ประมาณ 30 วินาทีแทนการตีได้ แต่โฟมจะเนื้อหยาบกว่าใช้เครื่องตีเล็กน้อย' },
  { q: 'ใช้ VeLA Cold Brew แบบไหน?', a: 'เมนูนี้ใช้หัวเชื้อ VeLA แบบเข้มข้น เทได้เลยไม่ต้องผสมน้ำ เพราะโฟมคุกกี้หวานและน้ำแข็งจะช่วยปรับให้พอดี ใช้รสไหนก็ได้ (Original กลมดื่มง่าย หรือ Dark เข้มตัดหวานจะเข้ากับนมคุกกี้ที่สุด) ถ้าชอบอ่อนลงผสมน้ำนิดหน่อยได้' },
  { q: 'ทำล่วงหน้าได้ไหม?', a: 'โคลด์โฟมควรตีแล้วเทเสิร์ฟทันที ถ้าทิ้งไว้นานโฟมจะยุบและคุกกี้จะนิ่ม ส่วนกาแฟสกัดเย็นเตรียมแช่เย็นไว้ก่อนได้ แล้วค่อยตีโฟมตอนจะดื่ม' },
  { q: '1 แก้วใช้เวลานานไหม?', a: 'ไม่ถึง 5 นาที แค่มี VeLA Cold Brew กับเครื่องตีฟองนมแบบมือถือก็ทำเองที่บ้านได้ง่ายๆ' },
]

export default function DirtyCookieColdBrewPage() {
  const recipeLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: 'Dirty Cookie Cold Brew',
    image: [IMG],
    description: 'โคลด์บรูเข้มๆ ท็อปโคลด์โฟมนมคุกกี้แอนด์ครีม ทำเองที่บ้านได้ในไม่ถึง 5 นาที',
    author: { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    datePublished: UPDATED,
    inLanguage: 'th-TH',
    recipeCategory: 'เครื่องดื่ม',
    recipeCuisine: 'คาเฟ่',
    keywords: 'dirty cookie cold brew, สูตรโคลด์บรูคุกกี้, โคลด์โฟมคุกกี้, เมนูกาแฟสกัดเย็นทำเอง',
    prepTime: 'PT5M',
    totalTime: 'PT5M',
    recipeYield: '1 แก้ว',
    recipeIngredient: INGREDIENTS,
    recipeInstructions: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    video: {
      '@type': 'VideoObject',
      name: 'วิธีทำ Dirty Cookie Cold Brew',
      description: 'คลิปสอนทำ Dirty Cookie Cold Brew โคลด์บรูท็อปโคลด์โฟมนมคุกกี้ จาก VeLA Cold Brew',
      thumbnailUrl: [IMG],
      contentUrl: TTURL,
      embedUrl: TTURL,
      uploadDate: UPDATED,
      duration: 'PT50S',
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
      { '@type': 'ListItem', position: 3, name: 'Dirty Cookie Cold Brew', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-recipe-dirtycookie" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeLd) }} />
      <Script id="ld-faq-dirtycookie" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-dirtycookie" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* TikTok embed script */}
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.muted }}>เมนูกาแฟสกัดเย็น</Link> › <span>Dirty Cookie Cold Brew</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            Dirty Cookie Cold Brew สูตรโคลด์บรูท็อปโคลด์โฟมนมคุกกี้ ทำเองใน 5 นาที
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 20 }}>อัปเดตล่าสุด 14 ธันวาคม 2026 · โดย VeLA Cold Brew · ทำได้ 1 แก้ว · ใช้เวลา ~5 นาที</p>

          {/* รูปปก */}
          <img src="/recipes/dirty-cookie-cover.jpg" alt="Dirty Cookie Cold Brew โคลด์บรูท็อปโคลด์โฟมนมคุกกี้"
            style={{ display: 'block', width: '100%', maxWidth: 360, height: 'auto', borderRadius: 16, margin: '0 auto 24px', border: `1px solid ${C.line}` }} />

          <p>
            <strong>Dirty Cookie Cold Brew</strong> คือโคลด์บรูเข้มๆ ที่ท็อปด้วยโคลด์โฟมนมคุกกี้เนื้อแน่น
            จิบแรกได้ฟองนุ่มรสคุกกี้แอนด์ครีม แล้วตามด้วยกาแฟสกัดเย็นที่ละมุนไม่เปรี้ยว ยิ่งคนยิ่ง “ดี้ตี้”
            ทำได้ 1 แก้วในไม่ถึง 5 นาที แค่มี{' '}
            <Link href="/" style={{ color: C.orange, fontWeight: 700 }}>VeLA Cold Brew</Link>{' '}
            กับเครื่องตีฟองนมแบบมือถือ
          </p>

          {/* คลิป TikTok */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '32px 0 12px' }}>ดูคลิปวิธีทำ</h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 8px' }}>
            {/* eslint-disable-next-line @next/next/no-sync-scripts */}
            <blockquote className="tiktok-embed" cite={TTURL} data-video-id={TTID}
              style={{ maxWidth: 605, minWidth: 288, margin: 0 }}>
              <section>
                <a target="_blank" rel="noopener noreferrer" href={TTURL}>ดูคลิป Dirty Cookie Cold Brew บน TikTok @velacoldbrew</a>
              </section>
            </blockquote>
          </div>

          {/* ส่วนผสม */}
          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ส่วนผสม (1 แก้ว ~16 oz)</h2>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>วัตถุดิบ</th><th style={th}>ปริมาณ</th></tr></thead>
              <tbody>
                <tr><td style={td}>คุกกี้แซนด์วิชช็อกโกแลตไส้ครีม</td><td style={td}>2 ชิ้น (แยกไส้ครีม/ตัวคุกกี้)</td></tr>
                <tr><td style={td}>วิปปิ้งครีม</td><td style={td}>30 ml</td></tr>
                <tr><td style={td}>นม (ชนิดใดก็ได้)</td><td style={td}>20 ml</td></tr>
                <tr><td style={td}>ไซรัปวานิลลา</td><td style={td}>10 ml</td></tr>
                <tr><td style={td}>น้ำแข็ง</td><td style={td}>เต็มแก้ว</td></tr>
                <tr><td style={td}><Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อ VeLA Cold Brew</Link></td><td style={td}>150 ml (ใช้เข้มข้น ไม่ผสมน้ำ)</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 15, color: C.muted }}>อุปกรณ์: ถ้วยผสมเล็ก · ไม้ตำ (muddler) หรือหลังช้อน · เครื่องตีฟองนมแบบมือถือ · แก้วเสิร์ฟ ~16 oz</p>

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
            <li style={{ marginBottom: 8 }}>โฟมต้องแน่นแต่ยังไหลได้ — ถ้าตีจนแข็งโฟมจะไม่เรียบ ถ้าตีน้อยโฟมจะจมผสมกับกาแฟ</li>
            <li style={{ marginBottom: 8 }}>เทโฟมช้าๆ ชิดผิวน้ำแข็ง จะได้ชั้นขาว–ดำแยกกันชัดสวย</li>
            <li style={{ marginBottom: 8 }}>ใช้นมสด นมโอ๊ต หรือนมอัลมอนด์ได้หมด — นมไขมันสูงให้โฟมเนื้อแน่นกว่า</li>
            <li style={{ marginBottom: 8 }}>ชอบหวานน้อย ลดไซรัปเหลือ 5 ml ได้ เพราะไส้ครีมคุกกี้ให้ความหวานอยู่แล้ว</li>
            <li style={{ marginBottom: 8 }}>อยากได้กาแฟเข้มกลมไม่เปรี้ยว เลือก{' '}
              <Link href="/product/ORIGINAL" style={{ color: C.orange, fontWeight: 700 }}>Original</Link> หรือ{' '}
              <Link href="/product/DARK" style={{ color: C.orange, fontWeight: 700 }}>Dark</Link> จะเข้ากับนมคุกกี้ที่สุด</li>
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
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากทำ Dirty Cookie ที่บ้าน?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ผลิตสดทุกวัน — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
