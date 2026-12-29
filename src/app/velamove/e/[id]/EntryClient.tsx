'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const C = { brown: '#3D1F0F', orange: '#D64B2A', cream: '#EDE8DF', card: '#F5F1EB', line: '#E0D9CE', muted: '#8C7B6E', green: '#3F7D5B' }

type E = { id: string; display_name: string; tiktok_handle?: string; tiktok_url: string; video_id: string; views: number; is_final: boolean; rank?: number | null; measure_at?: string }

export default function EntryClient({ id }: { id: string }) {
  const [e, setE] = useState<E | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch(`${API}/velamove/entries/${id}/public`).then(r => r.ok ? r.json() : null)
      .then(setE).catch(() => {}).finally(() => setLoaded(true))
  }, [id])

  useEffect(() => {
    if (!e) return
    const s = document.createElement('script')
    s.src = 'https://www.tiktok.com/embed.js'; s.async = true
    document.body.appendChild(s)
    return () => { try { document.body.removeChild(s) } catch {} }
  }, [e?.video_id])

  const url = typeof window !== 'undefined' ? window.location.href : ''
  const share = (where: string) => {
    const u = encodeURIComponent(url)
    if (where === 'line') window.open(`https://social-plugins.line.me/lineit/share?url=${u}`, '_blank')
    else if (where === 'fb') window.open(`https://www.facebook.com/sharer/sharer.php?u=${u}`, '_blank')
    else { navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500) }) }
  }

  return (
    <main style={{ background: C.cream, minHeight: '100vh', color: C.brown }}>
      <section style={{ background: C.brown, color: C.cream, padding: '22px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>#VeLAMove2027</h1>
        <p style={{ opacity: .85, margin: '4px 0 0', fontSize: 14 }}>มาเชียร์คลิปนี้กัน 🏃</p>
      </section>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '20px 16px 60px' }}>
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <Link href="/velamove/leaderboard" style={{ color: C.orange, fontWeight: 700, textDecoration: 'none' }}>← ลีดเดอร์บอร์ด</Link>
        </div>

        {!loaded && <p style={{ textAlign: 'center', color: C.muted }}>กำลังโหลด…</p>}
        {loaded && !e && <p style={{ textAlign: 'center', color: C.muted }}>ไม่พบผลงานนี้ หรือยังไม่เปิดแสดง</p>}

        {e && (
          <>
            <div style={{ background: '#fff', border: `1px solid ${C.line}`, borderRadius: 14, padding: '14px 16px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
              {e.rank && <div style={{ fontSize: 26, fontWeight: 900, color: C.orange }}>{e.rank === 1 ? '🥇' : e.rank === 2 ? '🥈' : e.rank === 3 ? '🥉' : `#${e.rank}`}</div>}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 17 }}>{e.display_name}</div>
                {e.tiktok_handle && <div style={{ fontSize: 13, color: C.muted }}>@{e.tiktok_handle}</div>}
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 900, fontSize: 20, color: C.brown }}>{e.views.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: C.muted }}>วิว{e.is_final ? ' (สุดท้าย ✓)' : ''}</div>
              </div>
            </div>

            {/* TikTok embed */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
              <blockquote className="tiktok-embed" cite={e.tiktok_url} data-video-id={e.video_id}
                style={{ maxWidth: 605, minWidth: 325, margin: 0 }}>
                <section><a href={e.tiktok_url} target="_blank" rel="noopener noreferrer">ดูคลิปบน TikTok</a></section>
              </blockquote>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              <button onClick={() => share('line')} style={{ ...sbtn, background: '#06C755' }}>แชร์ LINE</button>
              <button onClick={() => share('fb')} style={{ ...sbtn, background: '#1877F2' }}>แชร์ FB</button>
              <button onClick={() => share('copy')} style={{ ...sbtn, background: C.brown }}>{copied ? 'คัดลอกแล้ว ✓' : 'คัดลอกลิงก์'}</button>
            </div>

            <div style={{ textAlign: 'center', marginTop: 20 }}>
              <Link href="/velamove" style={{ color: C.orange, fontWeight: 700, textDecoration: 'none' }}>อยากร่วมบ้าง? ดูกิจกรรม →</Link>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

const sbtn: React.CSSProperties = { color: '#fff', fontWeight: 700, fontSize: 14, padding: '11px 6px', borderRadius: 10, border: 0, cursor: 'pointer' }
