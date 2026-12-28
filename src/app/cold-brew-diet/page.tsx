import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/cold-brew-diet`
const UPDATED = '2026-12-22'

export const metadata: Metadata = {
  title: 'กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก — สายเฮลตี้ดื่มยังไงให้พอดี',
  description:
    'กาแฟสกัดเย็นดำไม่มีน้ำตาล แคลอรี่ต่ำ เป็นตัวเลือกของสายคุมน้ำหนักที่อยากได้เครื่องดื่มมีรสชาติ — อะไรที่ทำให้แคลพุ่ง ดื่มยังไงให้พอดี และเมนูคุมแคลทำเอง (ข้อมูลไลฟ์สไตล์ ไม่เคลมรักษาโรค)',
  keywords: ['กาแฟสกัดเย็น ลดน้ำหนัก', 'กาแฟดำไม่มีน้ำตาล', 'กาแฟดำ แคลอรี่', 'กาแฟคุมน้ำหนัก', 'กาแฟสกัดเย็น คีโต', 'กาแฟดำ สายเฮลตี้'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก — ดื่มยังไงให้พอดี',
    description: 'แคลอรี่ต่ำ · อะไรทำให้แคลพุ่ง · ดื่มแค่ไหนพอดี · เมนูคุมแคลทำเอง',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: `${SITE}/articles/cold-brew-diet.jpg`, width: 1200, height: 675, alt: 'VeLA Cold Brew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก',
    description: 'แคลอรี่ต่ำ · ดื่มยังไงให้พอดี · เมนูคุมแคลทำเอง',
  },
}

const FAQ: { q: string; a: string }[] = [
  { q: 'กาแฟสกัดเย็นดำช่วยลดน้ำหนักได้ไหม?', a: 'กาแฟดำไม่มีน้ำตาลเป็นเครื่องดื่มแคลอรี่ต่ำ จึงเป็นตัวเลือกแทนเครื่องดื่มหวานสำหรับคนที่กำลังคุมแคลอรี่ แต่การลด/คุมน้ำหนักขึ้นกับพลังงานรวมทั้งวันและการใช้พลังงาน ไม่ใช่เครื่องดื่มใดเครื่องดื่มหนึ่ง กาแฟช่วยได้ในแง่ "ไม่เพิ่มแคลส่วนเกิน" ถ้าดื่มแบบไม่เติมน้ำตาล' },
  { q: 'กาแฟดำสกัดเย็นมีกี่แคลอรี่?', a: 'กาแฟดำสกัดเย็นไม่เติมน้ำตาล/นม มีแคลอรี่ต่ำมาก (แทบไม่มี) แคลอรี่จะเพิ่มตามสิ่งที่เติม เช่น น้ำตาล นม ไซรัป วิปครีม' },
  { q: 'คุมน้ำหนักอยู่ ดื่มใส่นมได้ไหม?', a: 'ได้ แต่เลือกชนิดและปริมาณ เช่น นมไขมันต่ำหรือนมพืชไม่เติมน้ำตาล และลด/งดไซรัป จะคุมแคลได้ง่ายกว่า ถ้าอยากแคลต่ำสุดให้ดื่มดำ' },
  { q: 'ดื่มกาแฟดำตอนไหนของวัน?', a: 'เหมาะช่วงเช้า–บ่าย หลีกเลี่ยงดื่มใกล้เวลานอน (ทั่วไปแนะนำเว้นก่อนนอนอย่างน้อย 6 ชั่วโมง) และไม่ควรดื่มแทนมื้ออาหาร การอดอาหารแล้วพึ่งกาแฟไม่ใช่วิธีคุมน้ำหนักที่ดีต่อสุขภาพ' },
  { q: 'กาแฟดำไม่มีน้ำตาล เข้าคีโต/IF ได้ไหม?', a: 'กาแฟดำเพียวๆ ไม่มีน้ำตาลแทบไม่มีแคลและคาร์บ หลายคนที่ทำคีโตหรือ IF จึงดื่มได้ แต่ควรดูแนวทางของแต่ละคนและปรึกษาผู้เชี่ยวชาญถ้ามีภาวะสุขภาพ บทความนี้เป็นข้อมูลทั่วไป ไม่ใช่คำแนะนำทางการแพทย์' },
]

export default function ColdBrewDietPage() {
  const articleLd = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: 'กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก — สายเฮลตี้ดื่มยังไงให้พอดี',
    description: 'กาแฟสกัดเย็นดำไม่มีน้ำตาล แคลอรี่ต่ำ ตัวเลือกของสายคุมน้ำหนัก — อะไรทำให้แคลพุ่ง และดื่มยังไงให้พอดี',
    image: [`${SITE}/articles/cold-brew-diet.jpg`], inLanguage: 'th-TH',
    datePublished: UPDATED, dateModified: UPDATED,
    author: { '@type': 'Organization', name: 'VeLA Cold Brew', url: SITE },
    publisher: { '@id': `${SITE}/#organization` }, mainEntityOfPage: URL,
  }
  const faqLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const breadcrumbLd = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าแรก', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'กาแฟดำกับการคุมน้ำหนัก', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-article-diet" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Script id="ld-faq-diet" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-diet" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> › <span>กาแฟดำกับการคุมน้ำหนัก</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            กาแฟดำไม่มีน้ำตาล กับการคุมน้ำหนัก — สายเฮลตี้ดื่มยังไงให้พอดี
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>อัปเดตล่าสุด 22 ธันวาคม 2026 · โดย VeLA Cold Brew</p>

          <img
            src="/articles/cold-brew-diet.jpg"
            alt="กาแฟดำสกัดเย็น ไม่ใส่น้ำตาล ไม่ใส่นม แคลอรี่ต่ำ สำหรับสายคุมน้ำหนัก VeLA cold brew"
            width={1200} height={675}
            style={{ width: '100%', height: 'auto', borderRadius: 16, margin: '0 0 28px', border: `1px solid ${C.line}` }}
          />

          <p>
            สำหรับสายคุมน้ำหนักที่อยากได้เครื่องดื่มมีรสชาติแต่ไม่อยากเพิ่มแคลอรี่
            <strong>กาแฟดำไม่มีน้ำตาล</strong> คือตัวเลือกยอดนิยม และกาแฟสกัดเย็น (cold brew)
            ยิ่งดื่มดำได้ง่ายเพราะรสนุ่มกลมไม่เปรี้ยวจัด บทความนี้เล่าแบบ
            <strong>ไลฟ์สไตล์เข้าใจง่าย</strong> ว่ากาแฟดำช่วยอะไรได้บ้างในการคุมแคล อะไรที่ทำให้แคลพุ่งโดยไม่รู้ตัว
            และดื่มยังไงให้พอดี — ไม่เคลมว่าเป็นยาลดน้ำหนักหรือรักษาโรค
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ทำไมกาแฟดำเป็นเพื่อนของสายคุมน้ำหนัก</h2>
          <p>
            กาแฟดำเพียวๆ ไม่เติมน้ำตาลหรือนม มีแคลอรี่ <strong>ต่ำมากแทบจะเป็นศูนย์</strong>
            จึงเติมความสดชื่นและรสชาติได้โดยไม่กินโควตาแคลอรี่ของวัน หลายคนใช้แทนเครื่องดื่มหวาน
            (ชานมไข่มุก น้ำอัดลม กาแฟปั่นใส่วิป) ที่ให้พลังงานสูง — แค่เปลี่ยนเครื่องดื่มประจำวัน
            ก็ช่วยลดแคลส่วนเกินได้พอสมควร ทั้งนี้ผลต่อน้ำหนักขึ้นกับ
            <strong>อาหารรวมทั้งวันและการใช้พลังงาน</strong> ไม่ใช่กาแฟแก้วเดียว
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ตัวที่ทำให้แคลพุ่ง (ระวังของเติม)</h2>
          <p>
            ตัวกาแฟไม่ใช่ปัญหา — สิ่งที่ <strong>เติมลงไป</strong> ต่างหากที่เพิ่มแคลอรี่ ลองดูคร่าวๆ:
          </p>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>แบบ</th><th style={th}>แคลอรี่ (โดยประมาณ)</th></tr></thead>
              <tbody>
                <tr><td style={td}>กาแฟดำสกัดเย็น ไม่เติมอะไร</td><td style={td}>~0–5 แคล</td></tr>
                <tr><td style={td}>+ น้ำตาล 1 ช้อนชา</td><td style={td}>~16–20 แคล/ช้อน</td></tr>
                <tr><td style={td}>+ นมข้นหวาน 1 ช้อนโต๊ะ</td><td style={td}>~60–70 แคล</td></tr>
                <tr><td style={td}>+ ไซรัป 1 ปั๊ม (~10 ml)</td><td style={td}>~20–40 แคล</td></tr>
                <tr><td style={td}>+ วิปครีม/ท็อปปิ้ง</td><td style={td}>~50–100 แคลขึ้นไป</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 14, color: C.muted }}>* ค่าประมาณทั่วไป ต่างกันตามยี่ห้อและปริมาณ — ของเติมหลายอย่างรวมกันคือตัวที่ทำให้กาแฟ 1 แก้วแตะหลายร้อยแคล</p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ทำไมกาแฟสกัดเย็นดื่มดำง่ายกว่า</h2>
          <p>
            เหตุผลที่สายเฮลตี้ชอบดื่มดำแบบสกัดเย็นคือ รส <strong>นุ่ม กลม ไม่เปรี้ยวแสบ</strong>
            เพราะการแช่สกัดที่อุณหภูมิต่ำดึงกรดออกมาน้อยกว่าน้ำร้อน หลายคนที่ปกติต้องเติมน้ำตาลกลบความขม/เปรี้ยว
            พบว่าดื่มสกัดเย็นดำได้โดยไม่ต้องเติมอะไรเลย — เท่ากับตัดน้ำตาลออกได้แบบไม่ฝืน
            (อ่านเพิ่ม: <Link href="/cold-brew-health" style={{ color: C.orange, fontWeight: 700 }}>กาแฟสกัดเย็นกับสุขภาพ คาเฟอีนเท่าไหร่</Link>)
          </p>
          <p>
            หัวเชื้อ <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>VeLA Cold Brew</Link>{' '}
            เป็นแบบเข้มข้น เวลาดื่มดำเย็นผสมหัวเชื้อกับน้ำเปล่า <strong>สัดส่วน 1:1</strong> (เติมน้ำแข็ง)
            ก็ได้กาแฟดำสกัดเย็นแคลต่ำ ไม่ต้องพึ่งน้ำตาล รสไหนก็ดื่มดำได้ — สาย
            เข้มชอบ <Link href="/product/DARK" style={{ color: C.orange, fontWeight: 700 }}>Dark</Link>{' '}
            ส่วนคนทั่วไปเลือก <Link href="/product/ORIGINAL" style={{ color: C.orange, fontWeight: 700 }}>Original</Link> ที่กลมดื่มง่าย
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ดื่มยังไงให้พอดี (ไม่หักโหม)</h2>
          <ul style={{ paddingLeft: 22, margin: '0 0 8px' }}>
            <li style={{ marginBottom: 8 }}>ดื่มดำหรือเติมนมไขมันต่ำ/นมพืชไม่เติมน้ำตาล ลด/งดไซรัป</li>
            <li style={{ marginBottom: 8 }}>คาเฟอีนทั่วไปไม่เกินราว 400 มก./วัน (ประมาณกาแฟ 3–4 แก้ว) หัวเชื้อเข้มข้นให้คาเฟอีนมากกว่าต่อปริมาตร กะตามความเข้มที่ผสม</li>
            <li style={{ marginBottom: 8 }}><strong>ไม่ดื่มกาแฟแทนมื้ออาหาร</strong> — การอดอาหารแล้วพึ่งกาแฟไม่ใช่วิธีคุมน้ำหนักที่ดี</li>
            <li style={{ marginBottom: 8 }}>ไม่ดื่มใกล้เวลานอน เพื่อไม่ให้รบกวนการนอน (การนอนไม่พอมีผลต่อความหิวและน้ำหนัก)</li>
          </ul>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>เมนูคุมแคลทำเอง</h2>
          <p>
            อยากได้รสชาติแต่ยังคุมแคล ลองทำเองปรับหวานได้ตามใจ เช่น อเมริกาโน่เย็น (หัวเชื้อ 1 : น้ำ 1 + น้ำแข็ง)
            หรือกาแฟนมพืชไม่เติมน้ำตาล ดู{' '}
            <Link href="/cold-brew-recipes" style={{ color: C.orange, fontWeight: 700 }}>เมนูกาแฟสกัดเย็นทำเอง ปรับหวานได้</Link>{' '}
            แล้วเลือกสูตรที่แคลต่ำ ปรับความหวานเอง จะคุมได้ง่ายกว่าซื้อหน้าร้าน
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          <p style={{ marginTop: 24, fontSize: 14, color: C.muted }}>
            หมายเหตุ: บทความนี้เป็นข้อมูลไลฟ์สไตล์ทั่วไปเพื่อความเข้าใจ ไม่ใช่คำแนะนำทางการแพทย์หรือโภชนาการเฉพาะบุคคล
            การคุมน้ำหนักที่ยั่งยืนมาจากพฤติกรรมการกินและการใช้พลังงานโดยรวม หากมีภาวะสุขภาพหรือต้องการแผนเฉพาะบุคคล ควรปรึกษาแพทย์หรือนักโภชนาการ
          </p>

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '32px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากได้กาแฟดำนุ่มๆ ไม่ต้องเติมน้ำตาล?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ไม่ใส่วัตถุกันเสีย ผลิตสดทุกวัน — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
