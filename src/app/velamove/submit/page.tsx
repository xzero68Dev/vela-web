'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { authHeaders } from '@/lib/customerAuth'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E', green: '#3F7D5B' }

type Entry = { id: string; tiktok_url: string; tiktok_handle?: string; display_name: string; status: string; reject_reason?: string; views_latest?: number; views_final?: number; spark_code?: string }

const STATUS_TH: Record<string, string> = { pending: 'รอตรวจ', approved: 'อนุมัติแล้ว', rejected: 'ไม่ผ่าน', final: 'บันทึกยอดสุดท้ายแล้ว' }
const STATUS_COLOR: Record<string, string> = { pending: '#8a6d3b', approved: '#3F7D5B', rejected: '#C0392B', final: '#3F7D5B' }

export default function SubmitPage() {
  const { user, loading, login } = useAuth()
  const [elig, setElig] = useState<any>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [f, setF] = useState({ tiktok_url: '', tiktok_handle: '', display_name: '', phone: '', line_id: '', spark_code: '' })
  const [cr, setCr] = useState(false); const [cu, setCu] = useState(false); const [cm, setCm] = useState(false)
  const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)

  const loadMine = () => fetch(`${API}/velamove/entries/mine`, { headers: authHeaders() })
    .then(r => r.ok ? r.json() : { entries: [] }).then(d => setEntries(d.entries || [])).catch(() => {})
  useEffect(() => {
    if (!user) return
    setF(p => ({ ...p, display_name: p.display_name || user.display_name || user.name || '', phone: p.phone || user.phone || '' }))
    fetch(`${API}/velamove/eligibility`, { headers: authHeaders() }).then(r => r.ok ? r.json() : null).then(setElig).catch(() => {})
    loadMine()
  }, [user])

  const submit = async () => {
    setErr(''); setMsg('')
    if (!f.tiktok_url.trim()) return setErr('วางลิงก์คลิป TikTok')
    if (!f.display_name.trim()) return setErr('ใส่ชื่อที่จะโชว์บนลีดเดอร์บอร์ด')
    if (f.phone.replace(/\D/g, '').length !== 10) return setErr('เบอร์ต้องครบ 10 หลัก')
    if (!cr || !cu) return setErr('ต้องยอมรับกติกาและยินยอมให้ VeLA ใช้คลิป')
    setBusy(true)
    try {
      const res = await fetch(`${API}/velamove/entries`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({
          tiktok_url: f.tiktok_url.trim(), tiktok_handle: f.tiktok_handle.trim(),
          display_name: f.display_name.trim(), phone: f.phone.replace(/\D/g, ''),
          line_id: f.line_id.trim(), spark_code: f.spark_code.trim(),
          consent_rules: cr, consent_usage: cu, consent_marketing: cm,
        }),
      })
      const d = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(d.detail || 'ส่งไม่สำเร็จ')
      setMsg('ส่งคลิปเรียบร้อย! รอร้านตรวจอนุมัติก่อนขึ้นลีดเดอร์บอร์ด')
      setF(p => ({ ...p, tiktok_url: '', spark_code: '' })); setCr(false); setCu(false); setCm(false)
      loadMine()
    } catch (e: any) { setErr(e.message || 'ส่งไม่สำเร็จ') } finally { setBusy(false) }
  }

  const inp: React.CSSProperties = { width: '100%', padding: '11px 12px', border: `1px solid ${C.line}`, borderRadius: 10, fontSize: 15, boxSizing: 'border-box' }
  const lbl: React.CSSProperties = { fontWeight: 700, color: C.brown, fontSize: 14, margin: '12px 0 4px', display: 'block' }

  return (
    <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
      <section style={{ background: C.brown, color: C.cream, padding: '24px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 24, fontWeight: 900, margin: 0 }}>ส่งคลิป #VeLAMove2027</h1>
      </section>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <Link href="/velamove" style={{ color: C.orange, fontWeight: 700, textDecoration: 'none' }}>← หน้ากิจกรรม</Link>
          {'  ·  '}
          <Link href="/velamove/leaderboard" style={{ color: C.orange, fontWeight: 700, textDecoration: 'none' }}>ลีดเดอร์บอร์ด</Link>
        </div>

        {loading && <p style={{ textAlign: 'center', color: C.muted }}>กำลังโหลด…</p>}

        {!loading && !user && (
          <Card><p style={{ margin: '0 0 12px' }}>เข้าสู่ระบบก่อนเพื่อส่งคลิป (บัญชีเดียวกับสะสมแต้ม)</p>
            <button onClick={login} style={btn}>เข้าสู่ระบบ</button></Card>
        )}

        {!loading && user && elig && !elig.eligible && (
          <Card><p style={{ margin: '0 0 6px', fontWeight: 700 }}>ยังส่งคลิปไม่ได้</p>
            <p style={{ margin: '0 0 12px', color: C.muted, fontSize: 14 }}>ต้องซื้อชุด VeLA Move และชำระเงินก่อน</p>
            <Link href="/velamove#buy" style={{ ...btn, display: 'inline-block', textDecoration: 'none', textAlign: 'center' }}>ไปซื้อชุด VeLA Move →</Link></Card>
        )}

        {!loading && user && elig?.eligible && !elig.submit_open && (
          <Card><p style={{ margin: 0, fontWeight: 700 }}>ยังไม่ถึงช่วงรับคลิป หรือปิดรับแล้ว</p></Card>
        )}

        {!loading && user && elig?.eligible && elig.submit_open && (
          <Card>
            <label style={lbl}>ลิงก์คลิป TikTok *</label>
            <input style={inp} placeholder="https://www.tiktok.com/@you/video/..." value={f.tiktok_url} onChange={e => setF({ ...f, tiktok_url: e.target.value })} />
            <label style={lbl}>ชื่อที่โชว์บนลีดเดอร์บอร์ด *</label>
            <input style={inp} value={f.display_name} onChange={e => setF({ ...f, display_name: e.target.value })} />
            <label style={lbl}>ชื่อ TikTok (@)</label>
            <input style={inp} placeholder="@velacoldbrew" value={f.tiktok_handle} onChange={e => setF({ ...f, tiktok_handle: e.target.value })} />
            <label style={lbl}>เบอร์ติดต่อ (10 หลัก) *</label>
            <input style={inp} inputMode="numeric" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
            <label style={lbl}>LINE (ไม่บังคับ)</label>
            <input style={inp} value={f.line_id} onChange={e => setF({ ...f, line_id: e.target.value })} />
            <label style={lbl}>รหัสอนุญาตคลิป / Spark code (ไม่บังคับ — ใส่ทีหลังได้)</label>
            <input style={inp} value={f.spark_code} onChange={e => setF({ ...f, spark_code: e.target.value })} />

            <label style={{ display: 'flex', gap: 8, margin: '14px 0 0', fontSize: 14 }}>
              <input type="checkbox" checked={cr} onChange={e => setCr(e.target.checked)} /> ยอมรับกติกากิจกรรม *</label>
            <label style={{ display: 'flex', gap: 8, margin: '8px 0 0', fontSize: 14 }}>
              <input type="checkbox" checked={cu} onChange={e => setCu(e.target.checked)} /> ยินยอมให้ VeLA นำคลิปไปใช้ทำโฆษณา/โพสต์ซ้ำ *</label>
            <label style={{ display: 'flex', gap: 8, margin: '8px 0 0', fontSize: 14 }}>
              <input type="checkbox" checked={cm} onChange={e => setCm(e.target.checked)} /> รับข่าวสาร/โปรโมชัน (ไม่บังคับ)</label>

            {err && <p style={{ color: '#C0392B', fontSize: 14, margin: '12px 0 0' }}>{err}</p>}
            {msg && <p style={{ color: C.green, fontSize: 14, margin: '12px 0 0' }}>{msg}</p>}
            <button onClick={submit} disabled={busy} style={{ ...btn, marginTop: 14, opacity: busy ? .6 : 1 }}>{busy ? 'กำลังส่ง…' : 'ส่งคลิป'}</button>
          </Card>
        )}

        {entries.length > 0 && (
          <>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: C.brown, margin: '26px 0 8px' }}>คลิปที่ส่งแล้ว ({entries.length})</h2>
            {entries.map(e => (
              <div key={e.id} style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 14px', margin: '8px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <a href={e.tiktok_url} target="_blank" rel="noopener noreferrer" style={{ color: C.orange, fontWeight: 700, fontSize: 14, wordBreak: 'break-all' }}>{e.tiktok_handle ? `@${e.tiktok_handle}` : e.tiktok_url}</a>
                  <span style={{ flexShrink: 0, fontSize: 12, fontWeight: 700, color: STATUS_COLOR[e.status] || C.muted }}>{STATUS_TH[e.status] || e.status}</span>
                </div>
                {e.status === 'rejected' && e.reject_reason && <p style={{ margin: '6px 0 0', fontSize: 13, color: '#C0392B' }}>เหตุผล: {e.reject_reason}</p>}
                {(e.views_final ?? e.views_latest) != null && <p style={{ margin: '6px 0 0', fontSize: 13, color: C.muted }}>ยอดวิว: {(e.views_final ?? e.views_latest)?.toLocaleString()}{e.views_final != null ? ' (ยอดสุดท้าย)' : ''}</p>}
                {e.status === 'approved' && <Link href={`/velamove/e/${e.id}`} style={{ fontSize: 13, color: C.orange, fontWeight: 700 }}>ดูหน้าคลิป / แชร์ →</Link>}
              </div>
            ))}
          </>
        )}
      </div>
    </main>
  )
}

const btn: React.CSSProperties = { width: '100%', background: '#D64B2A', color: '#fff', fontWeight: 800, fontSize: 16, padding: '13px', borderRadius: 12, border: 0, cursor: 'pointer' }
function Card({ children }: { children: React.ReactNode }) {
  return <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 16, padding: 18 }}>{children}</div>
}
