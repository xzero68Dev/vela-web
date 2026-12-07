import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/how-to-brew-cold-brew`
const UPDATED = '2026-12-07'

export const metadata: Metadata = {
  title: 'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อ สัดส่วนหัวเชื้อ:น้ำ เท่าไหร่ (สูตร 1:1)',
  description:
    'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อเข้มข้นแบบละเอียด — สัดส่วนหัวเชื้อ:น้ำ VeLA คือ 1:1, ตารางสัดส่วนทำอเมริกาโน่เย็น ลาเต้ ชงร้อน ผสมโซดา พร้อมวิธีแก้ปัญหากาแฟจางหรือเข้มเกินไป',
  keywords: ['กาแฟสกัดเย็น ชงยังไง', 'วิธีชงกาแฟสกัดเย็น', 'สัดส่วนหัวเชื้อกาแฟสกัดเย็น', 'หัวเชื้อกาแฟ ชงยังไง', 'cold brew concentrate วิธีชง', 'กาแฟสกัดเย็น สัดส่วน'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อ — สัดส่วน 1:1 ชงง่ายใน 1 นาที',
    description: 'สัดส่วนหัวเชื้อ:น้ำ VeLA = 1:1 พร้อมตารางทำอเมริกาโน่ ลาเต้ ชงร้อน และวิธีแก้ปัญหาการชง',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: `${SITE}/logo.png`, alt: 'วิธีชงกาแฟสกัดเย็น VeLA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อ (สูตร 1:1)',
    description: 'สัดส่วนหัวเชื้อ:น้ำ = 1:1 ตารางทำเมนูต่างๆ + วิธีแก้ปัญหาการชง',
  },
}

const FAQ: { q: string; a: string }[] = [
  {
    q: 'หัวเชื้อกาแฟสกัดเย็น VeLA ใช้สัดส่วนชงเท่าไหร่?',
    a: 'สัดส่วนมาตรฐานคือ 1:1 — หัวเชื้อ 1 ส่วน ต่อ น้ำ (หรือนม) 1 ส่วน เพราะหัวเชื้อ VeLA สกัดเข้มข้นกว่าหัวเชื้อทั่วไปในตลาด (ที่มักแนะนำ 1:3 ถึง 1:4) ถ้าชอบอ่อนลงค่อยเติมน้ำ/น้ำแข็งเพิ่มทีละนิด ปรับได้ตามชอบ',
  },
  {
    q: 'ชงแล้วรสจางไป ทำยังไง?',
    a: 'ส่วนใหญ่เกิดจากน้ำแข็งละลายเจือจาง ให้เริ่มที่หัวเชื้อ:น้ำ 1:1 แล้วค่อยเติมน้ำแข็งลงในแก้ว ไม่ใช่เอาน้ำแข็งละลายมาเป็นน้ำผสม หรือเพิ่มสัดส่วนหัวเชื้อเป็น 1.5:1 สำหรับแก้วที่ใส่น้ำแข็งเยอะ',
  },
  {
    q: 'ชงร้อนได้ไหม?',
    a: 'ได้ ใช้หัวเชื้อเติมน้ำร้อนแทนน้ำเย็นในสัดส่วน 1:1 เหมือนกัน จะได้อเมริกาโน่ร้อนรสนุ่มไม่ขม ไม่ต้องใช้เครื่องชง แค่มีน้ำร้อนก็ได้กาแฟดื่มทันที',
  },
  {
    q: 'ผสมทีละขวดเก็บไว้ดื่มทั้งวันได้ไหม?',
    a: 'แนะนำให้ผสมทีละแก้วตอนจะดื่มจะได้รสดีที่สุด แต่ถ้าจะผสมล่วงหน้า ให้ผสมหัวเชื้อกับน้ำเปล่า (ไม่ใส่นม ไม่ใส่น้ำแข็ง) เก็บในตู้เย็น ดื่มภายใน 1–2 วัน ส่วนนมให้เติมตอนจะดื่ม',
  },
  {
    q: '1 ถุงชงได้กี่แก้ว?',
    a: 'หัวเชื้อ VeLA ขนาด 1 ลิตร ที่สัดส่วน 1:1 ชงได้ประมาณ 8–10 แก้ว (ขึ้นกับขนาดแก้วและปริมาณน้ำแข็ง) จึงคุ้มกว่าซื้อกาแฟแก้วละหลายสิบบาททุกวัน',
  },
]

export default function HowToBrewColdBrewPage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อ สัดส่วนหัวเชื้อ:น้ำ เท่าไหร่ (สูตร 1:1)',
    description: 'วิธีชงกาแฟสกัดเย็นจากหัวเชื้อเข้มข้น สัดส่วน 1:1 พร้อมตารางเมนูและวิธีแก้ปัญหาการชง',
    image: [`${SITE}/logo.png`],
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
      { '@type': 'ListItem', position: 2, name: 'วิธีชงกาแฟสกัดเย็น', item: URL },
    ],
  }
  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }
  const th = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: `2px solid ${C.line}`, fontWeight: 800, fontSize: 15 }
  const td = { padding: '10px 12px', borderBottom: `1px solid ${C.line}`, fontSize: 15, verticalAlign: 'top' as const }

  return (
    <>
      <Script id="ld-article-howbrew" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Script id="ld-faq-howbrew" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-howbrew" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> › <span>วิธีชงกาแฟสกัดเย็น</span>
          </nav>
          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            วิธีชงกาแฟสกัดเย็นจากหัวเชื้อ สัดส่วนหัวเชื้อ:น้ำ เท่าไหร่?
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 28 }}>อัปเดตล่าสุด 7 ธันวาคม 2026 · โดย VeLA Cold Brew</p>

          <p>
            ข้อดีของ <strong>กาแฟสกัดเย็นแบบหัวเชื้อ (cold brew concentrate)</strong> คือชงง่ายมาก
            ไม่ต้องมีเครื่องชง ไม่ต้องต้มน้ำ แค่เทผสมก็ได้กาแฟแก้วโปรดใน 1 นาที
            แต่คำถามที่เจอบ่อยที่สุดคือ <em>“ใช้หัวเชื้อต่อน้ำเท่าไหร่ถึงจะอร่อย?”</em>
            บทความนี้ตอบให้ครบ ทั้งสัดส่วนมาตรฐาน ตารางทำเมนูต่างๆ และวิธีแก้ปัญหาเวลาชงแล้วรสไม่เข้าที่
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>สัดส่วนที่ถูกต้อง: หัวเชื้อ 1 : น้ำ 1</h2>
          <p>
            หัวเชื้อ VeLA <strong>สกัดเข้มข้นกว่าหัวเชื้อทั่วไปในตลาด</strong> ที่มักแนะนำสัดส่วน 1:3 ถึง 1:4
            ดังนั้นสูตรมาตรฐานของเราคือ <strong>1:1</strong> — หัวเชื้อ 1 ส่วน ต่อ น้ำ (หรือนม) 1 ส่วน
            ถ้าใช้สัดส่วนเจือจางแบบยี่ห้ออื่นกับหัวเชื้อ VeLA จะได้กาแฟที่จางเกินไป
            เริ่มที่ 1:1 ก่อนเสมอ แล้วค่อยปรับให้เข้มขึ้นหรืออ่อนลงตามชอบ
          </p>

          <div style={{ overflowX: 'auto', margin: '18px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead>
                <tr>
                  <th style={th}>เมนู</th>
                  <th style={th}>หัวเชื้อ : ของเหลว</th>
                  <th style={th}>วิธีทำสั้นๆ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={td}>อเมริกาโน่เย็น</td><td style={td}>1 : 1 (น้ำเปล่า)</td><td style={td}>เทหัวเชื้อ + น้ำเย็น ใส่น้ำแข็งในแก้ว</td></tr>
                <tr><td style={td}>ลาเต้เย็น</td><td style={td}>1 : 1 (นม)</td><td style={td}>เทหัวเชื้อ + นมจืด/นมข้นแล้วแต่ชอบ ใส่น้ำแข็ง</td></tr>
                <tr><td style={td}>อเมริกาโน่ร้อน</td><td style={td}>1 : 1 (น้ำร้อน)</td><td style={td}>เทหัวเชื้อ + น้ำร้อน คนให้เข้ากัน</td></tr>
                <tr><td style={td}>กาแฟโซดา / Dirty</td><td style={td}>1 : 1–1.5 (โซดา)</td><td style={td}>เทโซดาเย็นตามหัวเชื้อ ใส่น้ำแข็งเยอะ</td></tr>
                <tr><td style={td}>เข้มพิเศษ (สายเข้ม)</td><td style={td}>1.5 : 1</td><td style={td}>เพิ่มหัวเชื้อ เหมาะกับแก้วน้ำแข็งเยอะ</td></tr>
              </tbody>
            </table>
          </div>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ชงทีละแก้ว — 4 ขั้นตอน</h2>
          <ol style={{ paddingLeft: 22, margin: '0 0 8px' }}>
            <li>เขย่าถุง/ขวดหัวเชื้อเบาๆ ก่อนรินทุกครั้ง (น้ำมันกาแฟอาจแยกชั้นเล็กน้อย เป็นเรื่องปกติ)</li>
            <li>รินหัวเชื้อลงแก้วตามปริมาณที่ต้องการ เช่น 90 มล.</li>
            <li>เติมน้ำเปล่า/นม/น้ำร้อน เท่ากัน (90 มล.) ตามสัดส่วน 1:1</li>
            <li>ใส่น้ำแข็ง (ถ้าเย็น) คนเบาๆ แล้วปรับความเข้มตามชอบ เติมน้ำได้ถ้าอยากอ่อนลง</li>
          </ol>
          <p>
            อยากเข้าใจว่าหัวเชื้อสกัดเย็นคืออะไร ต่างจากกาแฟทั่วไปยังไง อ่านเพิ่มได้ที่บทความหลัก{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>หัวเชื้อกาแฟสกัดเย็น (Cold Brew Concentrate) คืออะไร</Link>{' '}
            และถ้าอยากรู้ว่าต่างจากกาแฟดริปยังไง อ่าน{' '}
            <Link href="/cold-brew-vs-drip" style={{ color: C.orange, fontWeight: 700 }}>กาแฟสกัดเย็น ต่างจากกาแฟดริปยังไง</Link>
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>แก้ปัญหาการชงที่เจอบ่อย</h2>
          <ul style={{ paddingLeft: 22, margin: '0 0 8px' }}>
            <li><strong>รสจางเกินไป</strong> — มักเกิดจากน้ำแข็งละลาย ให้ผสม 1:1 ก่อน แล้วค่อยเติมน้ำแข็งลงแก้ว หรือเพิ่มหัวเชื้อเป็น 1.5:1</li>
            <li><strong>เข้ม/ขมเกินไป</strong> — เติมน้ำหรือนมทีละนิดจนได้รสที่ชอบ สกัดเย็นขมน้อยอยู่แล้ว ปรับง่าย</li>
            <li><strong>อยากดื่มร้อน</strong> — ใช้น้ำร้อนแทนน้ำเย็น สัดส่วน 1:1 เท่าเดิม</li>
            <li><strong>ผสมล่วงหน้า</strong> — ผสมกับน้ำเปล่าเท่านั้น (ยังไม่ใส่นม/น้ำแข็ง) เก็บตู้เย็น ดื่มใน 1–2 วัน</li>
          </ul>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>เลือกรสไหนดี?</h2>
          <p>
            ถ้าเพิ่งเริ่ม แนะนำ{' '}
            <Link href="/product/ORIGINAL" style={{ color: C.orange, fontWeight: 700 }}>Original</Link> (กลมดื่มง่าย) หรือ{' '}
            <Link href="/product/DARK" style={{ color: C.orange, fontWeight: 700 }}>Dark</Link> (เข้มสายคั่วเข้ม)
            สายหอมหวานลอง <Link href="/product/HONEY" style={{ color: C.orange, fontWeight: 700 }}>Honey</Link> หรือ{' '}
            <Link href="/product/FRUITY" style={{ color: C.orange, fontWeight: 700 }}>Fruity</Link>
            ทุกรสใช้สัดส่วนชง 1:1 เหมือนกัน ต่างกันที่คาแรกเตอร์กลิ่นและรส
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '40px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากลองชงเองที่บ้าน?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>หัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ผลิตสดทุกวัน — ส่งฟรีทั่วไทย</p>
            <Link href="/" style={{ display: 'inline-block', background: C.orange, color: '#fff', fontWeight: 800, padding: '13px 28px', borderRadius: 12, textDecoration: 'none' }}>เลือกซื้อกาแฟสกัดเย็น →</Link>
          </div>
        </article>
      </main>
    </>
  )
}
