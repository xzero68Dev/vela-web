import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/cold-brew-health`
const UPDATED = '2026-12-14'

export const metadata: Metadata = {
  title: 'กาแฟสกัดเย็นดีต่อสุขภาพไหม? คาเฟอีนเท่าไหร่ ดื่มแค่ไหนพอดี',
  description:
    'กาแฟสกัดเย็น (cold brew) ดีต่อสุขภาพไหม มีคาเฟอีนเท่าไหร่ กรดน้อยกว่ากาแฟร้อนจริงไหม และดื่มวันละเท่าไหร่ถึงพอดี — ข้อมูลทั่วไปแบบเข้าใจง่าย ไม่โม้',
  keywords: ['กาแฟสกัดเย็น สุขภาพ', 'cold brew คาเฟอีน', 'กาแฟสกัดเย็น ดีไหม', 'กาแฟสกัดเย็น คาเฟอีนเท่าไหร่', 'cold brew กรดน้อย', 'กาแฟดำ แคลอรี่'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'กาแฟสกัดเย็นดีต่อสุขภาพไหม? คาเฟอีนเท่าไหร่',
    description: 'คาเฟอีน · กรดน้อยกว่ากาแฟร้อน · แคลอรี่ · ดื่มแค่ไหนพอดี — ข้อมูลทั่วไปเข้าใจง่าย',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: `${SITE}/articles/cold-brew-health.jpg`, width: 1200, height: 675, alt: 'VeLA Cold Brew' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'กาแฟสกัดเย็นดีต่อสุขภาพไหม คาเฟอีนเท่าไหร่',
    description: 'คาเฟอีน · กรดน้อย · แคลอรี่ · ดื่มแค่ไหนพอดี',
  },
}

const FAQ: { q: string; a: string }[] = [
  { q: 'กาแฟสกัดเย็นมีคาเฟอีนมากกว่ากาแฟร้อนไหม?', a: 'ขึ้นกับความเข้มข้นที่ชงเป็นหลัก ไม่ได้ขึ้นกับว่าเย็นหรือร้อน หัวเชื้อกาแฟสกัดเย็น (concentrate) จะมีคาเฟอีนต่อปริมาตรสูงเพราะใช้กาแฟต่อน้ำมาก แต่เวลาดื่มจริงผสมน้ำหรือนมเจือจางก่อน คาเฟอีนต่อแก้วจึงปรับได้ตามสัดส่วนที่ผสม' },
  { q: 'กาแฟสกัดเย็นกรดน้อยกว่ากาแฟร้อนจริงไหม?', a: 'โดยทั่วไปจริง การสกัดที่อุณหภูมิต่ำดึงสารที่ให้ความเปรี้ยว/กรดออกมาน้อยกว่าน้ำร้อน รสจึงนุ่มกลมกว่า หลายคนที่ดื่มกาแฟร้อนแล้วรู้สึกแสบท้องบอกว่าดื่มสกัดเย็นได้สบายกว่า แต่หากมีภาวะกรดไหลย้อนหรือโรคกระเพาะ ควรฟังร่างกายตัวเองและปรึกษาแพทย์' },
  { q: 'กาแฟสกัดเย็นมีแคลอรี่เท่าไหร่?', a: 'กาแฟดำสกัดเย็นไม่เติมน้ำตาล/นม แคลอรี่ต่ำมาก (แทบไม่มี) แคลอรี่จะเพิ่มตามสิ่งที่เติม เช่น นม ไซรัป วิปครีม ถ้าคุมน้ำหนักเลือกดื่มดำหรือเติมนมไขมันต่ำ/ลดไซรัป' },
  { q: 'ดื่มกาแฟสกัดเย็นวันละเท่าไหร่ถึงพอดี?', a: 'แนวทางทั่วไปสำหรับผู้ใหญ่สุขภาพดีคือคาเฟอีนไม่เกินราว 400 มก./วัน (ประมาณกาแฟ 3–4 แก้วทั่วไป) แต่หัวเชื้อเข้มข้นให้คาเฟอีนมากกว่าต่อปริมาตร ควรกะตามความเข้มที่ผสม คนท้อง เด็ก หรือผู้ที่ไวต่อคาเฟอีนควรจำกัดและปรึกษาแพทย์' },
  { q: 'ดื่มกาแฟสกัดเย็นตอนไหนดี?', a: 'เหมาะช่วงเช้า–บ่าย หลีกเลี่ยงดื่มใกล้เวลานอน (ทั่วไปแนะนำเว้นก่อนนอนอย่างน้อย 6 ชั่วโมง) เพราะคาเฟอีนอาจรบกวนการนอนในบางคน' },
]

export default function ColdBrewHealthPage() {
  const articleLd = {
    '@context': 'https://schema.org', '@type': 'Article',
    headline: 'กาแฟสกัดเย็นดีต่อสุขภาพไหม? คาเฟอีนเท่าไหร่ ดื่มแค่ไหนพอดี',
    description: 'ข้อมูลทั่วไปเรื่องกาแฟสกัดเย็น คาเฟอีน กรด แคลอรี่ และปริมาณที่เหมาะสม',
    image: [`${SITE}/articles/cold-brew-health.jpg`], inLanguage: 'th-TH',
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
      { '@type': 'ListItem', position: 2, name: 'กาแฟสกัดเย็นกับสุขภาพ', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-article-health" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Script id="ld-faq-health" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-health" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> › <span>กาแฟสกัดเย็นกับสุขภาพ</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            กาแฟสกัดเย็นดีต่อสุขภาพไหม? คาเฟอีนเท่าไหร่ ดื่มแค่ไหนพอดี
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 16 }}>อัปเดตล่าสุด 14 ธันวาคม 2026 · โดย VeLA Cold Brew</p>

          <img
            src="/articles/cold-brew-health.jpg"
            alt="กาแฟสกัดเย็นดำ ไม่ใส่น้ำตาล แคลอรี่ต่ำ คาเฟอีนนุ่มกว่ากาแฟร้อน VeLA"
            width={1200} height={675}
            style={{ width: '100%', height: 'auto', borderRadius: 16, margin: '0 0 28px', border: `1px solid ${C.line}` }}
          />

          <p>
            กาแฟสกัดเย็น (cold brew) ได้รับความนิยมขึ้นเรื่อยๆ และคำถามที่เจอบ่อยคือ
            “ดีต่อสุขภาพไหม” กับ “คาเฟอีนเยอะกว่ากาแฟทั่วไปหรือเปล่า” บทความนี้สรุป
            <strong>ข้อมูลทั่วไปแบบกลางๆ</strong> ให้เข้าใจง่าย ไม่เคลมเกินจริง —
            กาแฟเป็นเครื่องดื่มที่ดื่มได้ในปริมาณพอเหมาะ ประโยชน์และข้อควรระวังขึ้นกับแต่ละคน
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คาเฟอีนในกาแฟสกัดเย็นมากแค่ไหน?</h2>
          <p>
            สิ่งที่กำหนดคาเฟอีนคือ <strong>ความเข้มข้นที่ชง</strong> ไม่ใช่ว่าเย็นหรือร้อน
            หัวเชื้อกาแฟสกัดเย็น (concentrate) ใช้กาแฟต่อน้ำในสัดส่วนสูง ตัวหัวเชื้อจึงมีคาเฟอีนต่อปริมาตรมาก
            แต่เวลาดื่มจริงต้องผสมน้ำหรือนมก่อน คาเฟอีนต่อแก้วจึงปรับได้ตามที่เราผสม —
            ผสมบางก็คาเฟอีนน้อยลง ผสมเข้มก็มากขึ้น
          </p>
          <div style={{ overflowX: 'auto', margin: '12px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead><tr><th style={th}>แบบ</th><th style={th}>คาเฟอีน (โดยประมาณ)</th></tr></thead>
              <tbody>
                <tr><td style={td}>กาแฟชงทั่วไป 1 แก้ว</td><td style={td}>~80–100 มก. (แล้วแต่สูตร)</td></tr>
                <tr><td style={td}>กาแฟสกัดเย็นผสมแล้ว 1 แก้ว</td><td style={td}>ใกล้เคียงกาแฟทั่วไป ปรับตามความเข้มที่ผสม</td></tr>
                <tr><td style={td}>หัวเชื้อเข้มข้น (ก่อนผสม)</td><td style={td}>สูงต่อปริมาตร — อย่าดื่มเพียวมากเกินไป</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 14, color: C.muted }}>* ตัวเลขเป็นค่าประมาณทั่วไป คาเฟอีนจริงต่างกันตามเมล็ด การคั่ว และสัดส่วนที่ชง</p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>กรดน้อยกว่ากาแฟร้อน — นุ่มกว่า ดื่มง่ายกว่า</h2>
          <p>
            จุดเด่นที่หลายคนชอบคือ กาแฟสกัดเย็นมักให้รส <strong>นุ่ม กลม ไม่เปรี้ยวจัด</strong>
            เพราะการแช่สกัดที่อุณหภูมิต่ำดึงสารที่ให้ความเปรี้ยวและกรดออกมาน้อยกว่าน้ำร้อน
            คนที่ดื่มกาแฟร้อนแล้วรู้สึกแสบท้องหลายคนบอกว่าดื่มสกัดเย็นได้สบายท้องกว่า
            อย่างไรก็ตามนี่เป็นเรื่องของรสสัมผัสและความรู้สึกส่วนบุคคล ถ้ามีภาวะกรดไหลย้อนหรือโรคกระเพาะ
            ควรสังเกตร่างกายตัวเองและปรึกษาแพทย์ ไม่ถือเป็นการรักษา
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>แคลอรี่ต่ำ ถ้าดื่มดำไม่เติมน้ำตาล</h2>
          <p>
            กาแฟดำสกัดเย็นไม่เติมน้ำตาล/นม มีแคลอรี่ต่ำมาก จึงเป็นตัวเลือกของสายคุมน้ำหนักที่อยากได้เครื่องดื่มมีรสชาติ
            แต่พลังงานจะเพิ่มตามสิ่งที่เติม — นม ไซรัป วิปครีม เพิ่มทั้งความอร่อยและแคลอรี่
            ถ้าเน้นคุมแคล เลือกดื่มดำ หรือเติมนมไขมันต่ำ/นมพืช และลดไซรัป (
            <Link href="/cold-brew-recipes" style={{ color: C.orange, fontWeight: 700 }}>ดูเมนูทำเอง ปรับหวานได้</Link>)
            ทั้งนี้การคุมน้ำหนักขึ้นกับอาหารรวมทั้งวันและการใช้พลังงาน ไม่ใช่เครื่องดื่มใดเครื่องดื่มหนึ่ง
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ดื่มแค่ไหนถึงพอดี</h2>
          <p>
            แนวทางทั่วไปสำหรับผู้ใหญ่สุขภาพดีคือคาเฟอีน <strong>ไม่เกินราว 400 มก./วัน</strong>
            (ประมาณกาแฟทั่วไป 3–4 แก้ว) โดยหัวเชื้อเข้มข้นให้คาเฟอีนมากกว่าต่อปริมาตร ควรกะตามความเข้มที่ผสม
            กลุ่มที่ควรจำกัดเป็นพิเศษ: ผู้ที่ตั้งครรภ์หรือให้นมบุตร เด็ก ผู้ที่ไวต่อคาเฟอีน
            หรือมีภาวะหัวใจ/ความดัน — กรณีเหล่านี้ควรปรึกษาแพทย์ และฟังสัญญาณร่างกายตัวเอง (ใจสั่น นอนไม่หลับ = สัญญาณว่ามากไป)
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          <p style={{ marginTop: 24, fontSize: 14, color: C.muted }}>
            หมายเหตุ: บทความนี้เป็นข้อมูลทั่วไปเพื่อความเข้าใจ ไม่ใช่คำแนะนำทางการแพทย์ หากมีภาวะสุขภาพหรือข้อสงสัยเฉพาะบุคคล ควรปรึกษาแพทย์หรือเภสัชกร
          </p>

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '32px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากลองกาแฟสกัดเย็นนุ่มๆ?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ไม่ใส่วัตถุกันเสีย ผลิตสดทุกวัน — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
