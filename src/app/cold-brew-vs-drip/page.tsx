import type { Metadata } from 'next'
import Script from 'next/script'
import Link from 'next/link'

const SITE = 'https://velacoldbrew.com'
const URL  = `${SITE}/cold-brew-vs-drip`
const UPDATED = '2026-11-28'

export const metadata: Metadata = {
  title: 'กาแฟสกัดเย็น (Cold Brew) ต่างจากกาแฟดริปยังไง? เทียบรสชาติ ความขม คาเฟอีน',
  description:
    'เปรียบเทียบกาแฟสกัดเย็น (cold brew) กับกาแฟดริป (drip/pour over) แบบเข้าใจง่าย — วิธีสกัด รสชาติ ความขม ปริมาณคาเฟอีน การเก็บ และควรเลือกแบบไหน พร้อมวิธีชงหัวเชื้อสกัดเย็นที่บ้าน',
  keywords: ['cold brew ต่างจากดริป', 'กาแฟสกัดเย็น ต่างจากกาแฟดริป', 'cold brew vs drip', 'กาแฟสกัดเย็นกับดริป ต่างกันยังไง', 'กาแฟสกัดเย็นขมไหม', 'cold brew คาเฟอีน', 'กาแฟสกัดเย็น ชงยังไง'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'กาแฟสกัดเย็น (Cold Brew) ต่างจากกาแฟดริปยังไง?',
    description: 'เทียบวิธีสกัด รสชาติ ความขม คาเฟอีน การเก็บ และควรเลือกแบบไหน — อ่านจบเลือกเป็น',
    url: URL, siteName: 'VeLA Cold Brew', type: 'article', locale: 'th_TH',
    images: [{ url: `${SITE}/logo.png`, alt: 'VeLA Cold Brew vs Drip' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'กาแฟสกัดเย็น vs กาแฟดริป ต่างกันยังไง',
    description: 'เทียบวิธีสกัด รสชาติ ความขม คาเฟอีน การเก็บ — อ่านจบเลือกเป็น',
  },
}

const FAQ: { q: string; a: string }[] = [
  {
    q: 'กาแฟสกัดเย็นกับกาแฟดริป ต่างกันตรงไหนมากที่สุด?',
    a: 'ต่างกันที่ "อุณหภูมิและเวลาสกัด" กาแฟดริปใช้น้ำร้อนราด ผ่านกระดาษกรองภายใน 2–4 นาที ส่วนกาแฟสกัดเย็น (cold brew) แช่กาแฟกับน้ำเย็นนาน 12–24 ชั่วโมงขึ้นไป ผลคือดริปจะหอมเปรี้ยวสดใสและชงดื่มทันที ส่วนสกัดเย็นจะนุ่ม หวานกลม ขมและกรดน้อยกว่า เก็บได้นานกว่า',
  },
  {
    q: 'กาแฟสกัดเย็นขมน้อยกว่าดริปจริงไหม?',
    a: 'จริง เพราะการสกัดที่อุณหภูมิต่ำดึงสารที่ให้ความขมและกรด (เช่น กรดคลอโรจีนิกบางส่วน) ออกมาน้อยกว่าน้ำร้อน กาแฟสกัดเย็นจึงให้รสนุ่ม กลม ดื่มง่าย เหมาะกับคนที่ไม่ชอบกาแฟขมจัดหรือเปรี้ยวจัด',
  },
  {
    q: 'แบบไหนคาเฟอีนสูงกว่ากัน?',
    a: 'ขึ้นกับความเข้มข้นที่ชง หัวเชื้อกาแฟสกัดเย็น (concentrate) ตัวหัวเชื้อมักมีคาเฟอีนต่อปริมาตรสูงเพราะใช้กาแฟต่อน้ำมาก แต่เวลาดื่มจริงต้องผสมน้ำ/นมเจือจางก่อน คาเฟอีนต่อแก้วจึงปรับได้ตามสัดส่วนที่ผสม ส่วนกาแฟดริปคาเฟอีนต่อแก้วค่อนข้างคงที่ตามสูตรที่ชง',
  },
  {
    q: 'ถ้าอยากชงกาแฟง่าย ๆ ที่บ้านทุกวัน ควรเลือกแบบไหน?',
    a: 'ถ้าเน้นสะดวกและคุมรสง่าย เลือกหัวเชื้อกาแฟสกัดเย็น เพราะแค่เทผสมน้ำหรือนม ไม่ต้องมีอุปกรณ์ดริป ไม่ต้องต้มน้ำ 1 ขวดชงได้หลายแก้ว ส่วนกาแฟดริปเหมาะกับคนที่สนุกกับการชงและอยากได้กลิ่นหอมสดทีละแก้ว',
  },
  {
    q: 'กาแฟสกัดเย็นชงร้อนได้ไหม?',
    a: 'ได้ ใช้หัวเชื้อสกัดเย็นเติมน้ำร้อนแทนน้ำเย็น จะได้อเมริกาโน่ร้อนแบบนุ่มไม่ขม เหมาะกับวันที่อยากดื่มร้อนแต่ยังอยากได้คาแรกเตอร์กลมของสกัดเย็น',
  },
]

export default function ColdBrewVsDripPage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'กาแฟสกัดเย็น (Cold Brew) ต่างจากกาแฟดริปยังไง? เทียบรสชาติ ความขม คาเฟอีน',
    description: 'เปรียบเทียบกาแฟสกัดเย็นกับกาแฟดริป — วิธีสกัด รสชาติ ความขม คาเฟอีน การเก็บ และควรเลือกแบบไหน',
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
      { '@type': 'ListItem', position: 2, name: 'กาแฟสกัดเย็น ต่างจากกาแฟดริปยังไง', item: URL },
    ],
  }

  const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E' }

  return (
    <>
      <Script id="ld-article-cbvd" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <Script id="ld-faq-cbvd" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Script id="ld-breadcrumb-cbvd" type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
        <article style={{ maxWidth: 760, margin: '0 auto', padding: '32px 20px 72px', lineHeight: 1.75, fontSize: 17 }}>
          <nav style={{ fontSize: 13, color: C.muted, marginBottom: 16 }}>
            <Link href="/" style={{ color: C.muted }}>หน้าแรก</Link> ›{' '}
            <span>กาแฟสกัดเย็น ต่างจากกาแฟดริปยังไง</span>
          </nav>

          <h1 style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.3, margin: '0 0 12px' }}>
            กาแฟสกัดเย็น (Cold Brew) ต่างจากกาแฟดริปยังไง?
          </h1>
          <p style={{ color: C.muted, fontSize: 14, marginBottom: 28 }}>
            อัปเดตล่าสุด 28 พฤศจิกายน 2026 · โดย VeLA Cold Brew
          </p>

          <p>
            กาแฟสองแบบที่คนสับสนกันบ่อยที่สุดคือ <strong>กาแฟสกัดเย็น (cold brew)</strong> กับ <strong>กาแฟดริป (drip / pour over)</strong>
            ทั้งคู่เป็นกาแฟดำที่ไม่ใช้เครื่องเอสเพรสโซ แต่รสชาติและวิธีชงต่างกันคนละเรื่อง บทความนี้เทียบให้เห็นชัด
            อ่านจบจะรู้ว่าแบบไหนเหมาะกับคุณ
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ต่างกันที่ “วิธีสกัด” เป็นหลัก</h2>
          <p>
            หัวใจที่ทำให้สองแบบนี้ต่างกันคือ <strong>อุณหภูมิและเวลาที่ใช้สกัด</strong>
          </p>
          <ul style={{ paddingLeft: 22, margin: '10px 0' }}>
            <li><strong>กาแฟดริป</strong> — ใช้น้ำร้อน (ราว 90–96°C) ค่อย ๆ ราดผ่านกาแฟบดบนกระดาษกรอง ใช้เวลาเพียง 2–4 นาที</li>
            <li><strong>กาแฟสกัดเย็น</strong> — แช่กาแฟบดกับน้ำอุณหภูมิห้องหรือน้ำเย็นเป็นเวลานาน 12–24 ชั่วโมงขึ้นไป (VeLA สกัดกว่า 20 ชั่วโมง) แล้วจึงกรองออก</li>
          </ul>
          <p>
            น้ำร้อนดึงสารออกจากกาแฟได้เร็วและครบ รวมถึงกรดและสารที่ให้ความขม ส่วนน้ำเย็นดึงออกช้าและเลือกดึงเฉพาะส่วนที่นุ่มละมุน
            ผลลัพธ์ด้านรสชาติจึงต่างกันอย่างที่เราจะเทียบต่อไป
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>ตารางเทียบ cold brew กับ กาแฟดริป</h2>
          <div style={{ overflowX: 'auto', margin: '14px 0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15, background: C.card, borderRadius: 12, overflow: 'hidden' }}>
              <thead>
                <tr style={{ background: C.brown, color: C.cream }}>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>ประเด็น</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>กาแฟสกัดเย็น (Cold Brew)</th>
                  <th style={{ textAlign: 'left', padding: '10px 12px' }}>กาแฟดริป (Drip)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['อุณหภูมิน้ำ', 'เย็น / อุณหภูมิห้อง', 'ร้อน 90–96°C'],
                  ['เวลาสกัด', '12–24 ชม.+', '2–4 นาที'],
                  ['รสชาติ', 'นุ่ม หวานกลม ช็อกโกแลต', 'หอมสด เปรี้ยวสดใส ชัดเจน'],
                  ['ความขม/กรด', 'น้อย', 'มากกว่า'],
                  ['ดื่มทันที', 'หัวเชื้อต้องผสมน้ำ/นมก่อน', 'ชงเสร็จดื่มได้เลย'],
                  ['เก็บรักษา', 'เก็บเย็นได้หลายวัน–สัปดาห์', 'ควรดื่มทันทีหลังชง'],
                  ['อุปกรณ์', 'แทบไม่ต้องมี (ถ้าใช้หัวเชื้อ)', 'ต้องมีดริปเปอร์ + กระดาษกรอง'],
                ].map((r, i) => (
                  <tr key={i} style={{ borderTop: `1px solid ${C.line}` }}>
                    <td style={{ padding: '10px 12px', fontWeight: 700 }}>{r[0]}</td>
                    <td style={{ padding: '10px 12px' }}>{r[1]}</td>
                    <td style={{ padding: '10px 12px', color: C.muted }}>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>รสชาติต่างกันยังไง</h2>
          <p>
            <strong>กาแฟดริป</strong> เด่นเรื่องกลิ่นหอมสดและรสเปรี้ยวใสแบบผลไม้ (acidity) ที่ชัดเจน เหมาะกับคนที่ชอบรับรู้คาแรกเตอร์
            ของเมล็ดกาแฟแต่ละตัวเต็ม ๆ แต่ถ้าชงพลาดนิดเดียวก็อาจขมหรือเปรี้ยวเกินไปได้
          </p>
          <p>
            <strong>กาแฟสกัดเย็น</strong> ให้รสนุ่ม กลม หวานธรรมชาติ ออกโทนช็อกโกแลต/คาราเมล ขมและกรดน้อย ดื่มง่ายแม้ไม่เติมน้ำตาล
            เป็นเหตุผลที่คนไม่ค่อยดื่มกาแฟดำมักติดใจสกัดเย็นได้ง่ายกว่า
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>แล้วคาเฟอีนล่ะ?</h2>
          <p>
            มีความเข้าใจผิดว่ากาแฟสกัดเย็นคาเฟอีนสูงเสมอ ความจริงขึ้นกับ <strong>ความเข้มข้นที่ชง</strong> ตัวหัวเชื้อ (concentrate)
            มักมีคาเฟอีนต่อปริมาตรสูงเพราะใช้กาแฟต่อน้ำมาก แต่เวลาดื่มต้องผสมน้ำหรือนมเจือจางก่อน คาเฟอีนต่อแก้วจึง
            <strong> ปรับได้</strong> ตามสัดส่วนที่ผสม ส่วนกาแฟดริปคาเฟอีนต่อแก้วค่อนข้างคงที่ตามสูตร อยากได้แรง–เบาปรับที่สัดส่วนหัวเชื้อได้เลย
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>สรุป ควรเลือกแบบไหน</h2>
          <ul style={{ paddingLeft: 22, margin: '10px 0' }}>
            <li>อยาก <strong>สะดวก ชงเร็ว คุมรสง่าย ทำได้ทุกวัน</strong> → หัวเชื้อกาแฟสกัดเย็น</li>
            <li>ชอบ <strong>กลิ่นหอมสด เปรี้ยวใส และสนุกกับการชงทีละแก้ว</strong> → กาแฟดริป</li>
            <li>ไม่ชอบกาแฟขม/เปรี้ยวจัด → กาแฟสกัดเย็นจะถูกปากกว่า</li>
          </ul>
          <p>
            อยากเข้าใจเรื่องหัวเชื้อสกัดเย็นลึกขึ้น — ชงสัดส่วนเท่าไหร่ เก็บได้กี่วัน อ่านต่อได้ที่{' '}
            <Link href="/cold-brew-concentrate" style={{ color: C.orange, fontWeight: 700 }}>Cold Brew Concentrate คืออะไร</Link>
          </p>

          <h2 style={{ fontSize: 23, fontWeight: 800, margin: '36px 0 10px' }}>คำถามที่พบบ่อย</h2>
          {FAQ.map((f, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', margin: '10px 0' }}>
              <p style={{ fontWeight: 700, margin: '0 0 6px' }}>{f.q}</p>
              <p style={{ margin: 0, color: '#4a3a2c' }}>{f.a}</p>
            </div>
          ))}

          {/* CTA */}
          <div style={{ background: C.brown, color: C.cream, borderRadius: 16, padding: '24px 22px', margin: '40px 0 8px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: '0 0 8px', color: C.cream }}>อยากเริ่มจากกาแฟสกัดเย็นที่ชงง่าย?</h2>
            <p style={{ margin: '0 0 16px', opacity: 0.9 }}>
              หัวเชื้อ VeLA เมล็ด Arabica แม่จันใต้ สกัดเย็นกว่า 20 ชม. ไม่มีน้ำตาล ผลิตสดทุกวัน — ส่งฟรีทั่วไทย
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
