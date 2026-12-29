'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { authHeaders } from '@/lib/customerAuth'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E', green: '#3F7D5B' }

type Camp = {
  code: string; name: string; price: number; allowed_skus: string[]
  max_units_per_user: number; measure_days: number; status: string; is_test: boolean
  sale_open: boolean; submit_open: boolean
  sale_start: string; sale_end: string; submit_start: string; submit_end: string
}
type Elig = { eligible: boolean; units_bought: number; units_left: number; submit_open: boolean; max_units_per_user: number }

const fmtDate = (s: string) => {
  try { return new Date(s).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) } catch { return '' }
}

function VelaMoveInner() {
  const sp = useSearchParams(); const router = useRouter()
  const { user, login } = useAuth()
  const preview = sp.get('preview') || ''
  const [camp, setCamp] = useState<Camp | null>(null)
  const [elig, setElig] = useState<Elig | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [sku, setSku] = useState('ORIGINAL')
  const [qty, setQty] = useState(1)
  const [openRule, setOpenRule] = useState(false)

  useEffect(() => {
    fetch(`${API}/campaigns/velamove2027`).then(r => r.ok ? r.json() : null)
      .then(d => setCamp(d)).catch(() => {}).finally(() => setLoaded(true))
  }, [])
  useEffect(() => {
    if (!user) { setElig(null); return }
    fetch(`${API}/velamove/eligibility`, { headers: authHeaders() })
      .then(r => r.ok ? r.json() : null).then(setElig).catch(() => {})
  }, [user])

  if (!loaded) return <Shell><p style={{ textAlign: 'center', color: C.muted, padding: 40 }}>กำลังโหลด…</p></Shell>
  if (!camp) return <Shell><Notice title="ยังไม่เปิดกิจกรรม" text="กิจกรรมนี้ยังไม่เปิด กลับมาใหม่เร็ว ๆ นี้" /></Shell>
  // โหมดทดสอบ: ให้เข้าเฉพาะมี ?preview=
  if (camp.is_test && !preview) return <Shell><Notice title="ยังไม่เปิดกิจกรรม" text="กิจกรรม #VeLAMove2027 กำลังจะเปิดเร็ว ๆ นี้ 🏃" /></Shell>

  const unitsLeft = elig ? elig.units_left : camp.max_units_per_user
  const maxQty = Math.max(1, Math.min(camp.max_units_per_user, unitsLeft || camp.max_units_per_user))
  const price = camp.price

  const buy = () => {
    if (!user) { login(); return }
    const name = `ชุด VeLA Move (${sku === 'DARK' ? 'Dark' : 'Original'})`
    const cart = [{ sku, qty, price, name, price_original: price }]
    const q = encodeURIComponent(JSON.stringify(cart))
    router.push(`/checkout?cart=${q}&campaign=velamove2027`)
  }

  const Flavor = ({ id, label, desc }: { id: string; label: string; desc: string }) => (
    <button onClick={() => setSku(id)} style={{
      flex: 1, textAlign: 'left', padding: '12px 14px', borderRadius: 12, cursor: 'pointer',
      border: `2px solid ${sku === id ? C.orange : C.line}`, background: sku === id ? '#fff' : C.card,
    }}>
      <div style={{ fontWeight: 800, color: C.brown }}>{label}</div>
      <div style={{ fontSize: 13, color: C.muted }}>{desc}</div>
    </button>
  )

  return (
    <Shell>
      {camp.is_test && <div style={{ background: '#8a6d3b', color: '#fff', textAlign: 'center', padding: '6px', fontWeight: 700, fontSize: 13 }}>โหมดทดสอบ (preview) — ยังไม่เปิดจริง</div>}

      {/* HERO */}
      <section style={{ background: C.brown, color: C.cream, padding: '36px 20px 30px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, letterSpacing: 2, color: '#E8B9A9', fontWeight: 700 }}>VeLA MOVE · ประกวดคลิปออกกำลังกาย</div>
        <h1 style={{ fontSize: 34, fontWeight: 900, margin: '8px 0 6px' }}>#VeLAMove2027</h1>
        <p style={{ opacity: .9, margin: '0 0 20px' }}>ถ่ายคลิปออกกำลังกายคู่ถุง VeLA · ยอดวิวสูงสุดรับเงินรางวัล</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[['🥇 ที่ 1', '฿5,000'], ['🥈 ที่ 2', '฿3,000'], ['🥉 ที่ 3', '฿1,000']].map(([t, v]) => (
            <div key={t} style={{ background: '#fff', color: C.brown, borderRadius: 14, padding: '12px 18px', minWidth: 96 }}>
              <div style={{ fontSize: 13, color: C.muted }}>{t}</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.orange }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '24px 18px 64px' }}>
        {/* ELIGIBLE → ปุ่มส่งคลิป */}
        {elig?.eligible && (
          <div style={{ background: '#eaf4ee', border: `1.5px solid ${C.green}`, borderRadius: 14, padding: 16, marginBottom: 20, textAlign: 'center' }}>
            <p style={{ margin: '0 0 10px', fontWeight: 700, color: C.brown }}>คุณมีสิทธิ์ส่งคลิปแล้ว 🎉</p>
            <Link href="/velamove/submit" style={{ display: 'inline-block', background: C.green, color: '#fff', fontWeight: 800, padding: '12px 26px', borderRadius: 12, textDecoration: 'none' }}>ส่งคลิป / ดูผลงานของฉัน →</Link>
          </div>
        )}

        {/* 4 STEPS */}
        <h2 style={h2}>ร่วมสนุกใน 4 ขั้นตอน</h2>
        <ol style={{ paddingLeft: 0, listStyle: 'none', margin: '10px 0 24px' }}>
          {[
            ['1', 'ซื้อชุด VeLA Move', `เลือก Original หรือ Dark (฿${price} ส่งฟรี)`],
            ['2', 'ถ่ายคลิปออกกำลังกาย', 'ให้เห็นถุง VeLA ชัด ยาว 15–60 วิ'],
            ['3', 'โพสต์ลง TikTok', 'แท็ก @velacoldbrew + #VeLAMove2027 ตั้งเป็นสาธารณะ'],
            ['4', 'ส่งลิงก์ที่หน้านี้', 'ลุ้นยอดวิวสูงสุดบนลีดเดอร์บอร์ด'],
          ].map(([n, t, d]) => (
            <li key={n} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 14px', margin: '8px 0' }}>
              <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: 999, background: C.orange, color: '#fff', fontWeight: 800, display: 'grid', placeItems: 'center' }}>{n}</span>
              <span><b style={{ color: C.brown }}>{t}</b><br /><span style={{ color: C.muted, fontSize: 14 }}>{d}</span></span>
            </li>
          ))}
        </ol>

        {/* BUY BOX */}
        {!elig?.eligible && (
          <div id="buy" style={{ background: '#fff', border: `2px solid ${C.orange}`, borderRadius: 16, padding: 18, marginBottom: 24 }}>
            <h2 style={{ ...h2, marginTop: 0 }}>ซื้อชุด VeLA Move · ฿{price} <span style={{ fontSize: 14, color: C.green, fontWeight: 700 }}>ส่งฟรี</span></h2>
            <p style={{ color: C.muted, fontSize: 13, margin: '0 0 12px' }}>จำกัด {camp.max_units_per_user} ถุง/บัญชี · เฉพาะรส Original และ Dark</p>
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              <Flavor id="ORIGINAL" label="Original" desc="ไม่เปรี้ยวไม่ขม ตัวเริ่มต้น" />
              <Flavor id="DARK" label="Dark" desc="เข้ม คั่วเข้ม" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span style={{ color: C.muted, fontSize: 14 }}>จำนวน</span>
              <div style={{ display: 'flex', alignItems: 'center', border: `1px solid ${C.line}`, borderRadius: 10, overflow: 'hidden' }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={qtyBtn}>−</button>
                <span style={{ width: 40, textAlign: 'center', fontWeight: 800 }}>{qty}</span>
                <button onClick={() => setQty(q => Math.min(maxQty, q + 1))} style={qtyBtn}>+</button>
              </div>
              <span style={{ marginLeft: 'auto', fontWeight: 900, fontSize: 20, color: C.brown }}>฿{(price * qty).toLocaleString()}</span>
            </div>
            {elig && unitsLeft <= 0
              ? <p style={{ color: C.orange, fontWeight: 700, textAlign: 'center', margin: 0 }}>คุณซื้อครบ {camp.max_units_per_user} ถุงแล้ว</p>
              : <button onClick={buy} disabled={!camp.sale_open} style={{ width: '100%', background: camp.sale_open ? C.orange : C.muted, color: '#fff', fontWeight: 800, fontSize: 17, padding: '14px', borderRadius: 12, border: 0, cursor: camp.sale_open ? 'pointer' : 'not-allowed' }}>
                  {!user ? 'เข้าสู่ระบบเพื่อซื้อ' : camp.sale_open ? 'ซื้อชุด VeLA Move →' : 'ยังไม่เปิดขาย'}
                </button>}
            <p style={{ fontSize: 12, color: C.muted, margin: '10px 0 0', textAlign: 'center' }}>⚠️ ช่วงปีใหม่ร้านหยุดส่ง 31 ธ.ค.–3 ม.ค. · ออเดอร์ช่วงนี้เริ่มจัดส่ง 4 ม.ค.</p>
          </div>
        )}

        {/* LEADERBOARD LINK */}
        <Link href="/velamove/leaderboard" style={{ display: 'block', textAlign: 'center', background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px', color: C.brown, fontWeight: 800, textDecoration: 'none', marginBottom: 24 }}>
          🏆 ดูลีดเดอร์บอร์ด ลุ้นยอดวิว →
        </Link>

        {/* TIMELINE */}
        <h2 style={h2}>ไทม์ไลน์</h2>
        <ul style={{ paddingLeft: 18, color: C.brown, margin: '8px 0 24px', lineHeight: 1.9 }}>
          <li>เปิดขายชุดกิจกรรม: {fmtDate(camp.sale_start)} – {fmtDate(camp.sale_end)}</li>
          <li>รับคลิป (โพสต์ + ส่งลิงก์): {fmtDate(camp.submit_start)} – {fmtDate(camp.submit_end)}</li>
          <li>วัดผล: ยอดวิว ณ วันที่ {camp.measure_days} หลังโพสต์ของแต่ละคลิป</li>
          <li>ประกาศผล: หลังคลิปสุดท้ายครบ {camp.measure_days} วัน</li>
        </ul>

        {/* RULES */}
        <button onClick={() => setOpenRule(o => !o)} style={{ width: '100%', textAlign: 'left', background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: '14px 16px', fontWeight: 800, color: C.brown, cursor: 'pointer' }}>
          📋 กติกาฉบับเต็ม {openRule ? '▲' : '▼'}
        </button>
        {openRule && (
          <ul style={{ paddingLeft: 18, color: '#4a3a2c', fontSize: 14, lineHeight: 1.85, margin: '10px 0 0' }}>
            <li>ต้องซื้อชุด VeLA Move ผ่านหน้านี้และชำระเงินก่อนถึงจะส่งคลิปได้</li>
            <li>เห็นถุง VeLA ชัดในคลิป · ธีมออกกำลังกาย · ยาว 15–60 วินาที · เป็นคลิปใหม่ที่โพสต์ในช่วงรับคลิป</li>
            <li>แท็ก @velacoldbrew + #VeLAMove2027 · ตั้งคลิปเป็นสาธารณะจนประกาศผล · ห้ามลบคลิป</li>
            <li>ยินยอมให้ VeLA นำคลิปไปใช้ทำโฆษณา/โพสต์ซ้ำ (ส่งรหัสอนุญาตคลิปเพื่อใช้ยิงแอดได้)</li>
            <li>คะแนน = ยอดวิว TikTok ณ วันที่ {camp.measure_days} หลังโพสต์ ตามที่ร้านบันทึก (มีแคปหน้าจอเป็นหลักฐาน)</li>
            <li>1 บัญชีรับรางวัลได้ 1 รางวัล (นับคลิปที่วิวสูงสุด) · ส่งได้ไม่จำกัดคลิป</li>
            <li>ร้านขอสงวนสิทธิ์ตัดสิทธิ์คลิปที่ผิดกติกา · คำตัดสินของร้านถือเป็นที่สุด</li>
          </ul>
        )}
      </div>
    </Shell>
  )
}

const h2: React.CSSProperties = { fontSize: 20, fontWeight: 800, color: C.brown, margin: '24px 0 4px' }
const qtyBtn: React.CSSProperties = { width: 38, height: 38, border: 0, background: C.card, fontSize: 20, fontWeight: 800, color: C.brown, cursor: 'pointer' }

function Shell({ children }: { children: React.ReactNode }) {
  return <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>{children}</main>
}
function Notice({ title, text }: { title: string; text: string }) {
  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '80px 24px', textAlign: 'center' }}>
      <div style={{ fontSize: 46 }}>🏃</div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: C.brown, margin: '12px 0 8px' }}>{title}</h1>
      <p style={{ color: C.muted }}>{text}</p>
      <Link href="/" style={{ color: C.orange, fontWeight: 700 }}>← กลับหน้าแรก</Link>
    </div>
  )
}

export default function VelaMovePage() {
  return <Suspense fallback={null}><VelaMoveInner /></Suspense>
}
