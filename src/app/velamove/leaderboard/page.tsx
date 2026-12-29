'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E', green: '#3F7D5B' }

type Row = {
  id: string; rank: number; display_name: string; tiktok_handle?: string
  views: number; is_final: boolean; views_latest_at?: string; measure_at?: string
}

const daysLeft = (s?: string) => {
  if (!s) return null
  const ms = new Date(s).getTime() - Date.now()
  return ms <= 0 ? 0 : Math.ceil(ms / 86400000)
}
const medal = (r: number) => (r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : `#${r}`)

export default function LeaderboardPage() {
  const [rows, setRows] = useState<Row[]>([])
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    fetch(`${API}/velamove/leaderboard`).then(r => r.ok ? r.json() : { entries: [] })
      .then(d => setRows(d.entries || [])).catch(() => {}).finally(() => setLoaded(true))
  }, [])

  return (
    <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
      <section style={{ background: C.brown, color: C.cream, padding: '28px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 26, fontWeight: 900, margin: 0 }}>🏆 ลีดเดอร์บอร์ด #VeLAMove2027</h1>
        <p style={{ opacity: .85, margin: '6px 0 0', fontSize: 14 }}>จัดอันดับตามยอดวิว TikTok</p>
      </section>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Link href="/velamove" style={{ color: C.orange, fontWeight: 700, textDecoration: 'none' }}>← หน้ากิจกรรม</Link>
        </div>

        {!loaded && <p style={{ textAlign: 'center', color: C.muted }}>กำลังโหลด…</p>}
        {loaded && rows.length === 0 && (
          <div style={{ textAlign: 'center', color: C.muted, padding: '40px 0' }}>
            <div style={{ fontSize: 40 }}>🎬</div>
            <p>ยังไม่มีคลิปในลีดเดอร์บอร์ด — เป็นคนแรกเลย!</p>
            <Link href="/velamove" style={{ color: C.orange, fontWeight: 700 }}>ร่วมกิจกรรม →</Link>
          </div>
        )}

        {rows.map(r => {
          const dl = r.is_final ? null : daysLeft(r.measure_at)
          return (
            <Link key={r.id} href={`/velamove/e/${r.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12, background: '#fff',
                border: `1px solid ${r.rank <= 3 ? C.orange : C.line}`, borderRadius: 14, padding: '12px 14px', margin: '8px 0',
              }}>
                <div style={{ fontSize: r.rank <= 3 ? 24 : 16, fontWeight: 900, width: 40, textAlign: 'center', color: C.brown }}>{medal(r.rank)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, color: C.brown, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.display_name}</div>
                  <div style={{ fontSize: 13, color: C.muted }}>
                    {r.tiktok_handle ? `@${r.tiktok_handle}` : ''}
                    {r.is_final ? ' · ยอดสุดท้าย ✓' : dl != null ? ` · วัดผลอีก ${dl} วัน` : ''}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 900, fontSize: 18, color: C.orange }}>{r.views.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>วิว</div>
                </div>
              </div>
            </Link>
          )
        })}

        {loaded && rows.length > 0 && (
          <p style={{ fontSize: 12, color: C.muted, textAlign: 'center', marginTop: 16 }}>
            ยอดวิวระหว่างแข่งเป็นค่าโดยประมาณ (อัปเดตรายวัน) · ยอดตัดสินใช้ยอด ณ วันที่วัดผลที่ร้านบันทึกพร้อมแคปหน้าจอ
          </p>
        )}
      </div>
    </main>
  )
}
