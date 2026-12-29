'use client'
import { useState, useEffect, useCallback } from 'react'
import { useAdminAuth } from '@/components/useAdminAuth'
import { adminHeaders, onAdminUnauthorized } from '@/components/auth'
import AdminNav from '@/components/AdminNav'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const C = { brown: '#3D1F0F', orange: '#D64B2A', line: '#E0D9CE', muted: '#8C7B6E', green: '#3F7D5B', red: '#C0392B' }

type Entry = {
  id: string; status: string; display_name: string; tiktok_handle?: string; tiktok_url: string
  video_id: string; posted_at: string; measure_at: string; views_latest?: number; views_final?: number
  phone?: string; line_id?: string; spark_code?: string; reject_reason?: string; is_test?: boolean
}
const FILTERS = [['due_today', 'ครบกำหนดวันนี้'], ['pending', 'รอตรวจ'], ['all', 'ทั้งหมด']] as const
const d = (s?: string) => { try { return new Date(s!).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }) } catch { return '-' } }

export default function AdminVelaMove() {
  const ready = useAdminAuth()
  const [filter, setFilter] = useState<string>('due_today')
  const [rows, setRows] = useState<Entry[]>([])
  const [loading, setLoading] = useState(false)
  const [draft, setDraft] = useState<Record<string, { views: string; final: boolean; shot: string }>>({})
  const [refreshMsg, setRefreshMsg] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/admin/velamove/entries?filter=${filter}`, { headers: adminHeaders() })
      if (onAdminUnauthorized(res)) return
      const dj = await res.json()
      setRows(dj.entries || [])
    } catch {} finally { setLoading(false) }
  }, [filter])
  useEffect(() => { if (ready) load() }, [ready, load])

  const setStatus = async (id: string, status: string) => {
    let reason = ''
    if (status === 'rejected') { reason = window.prompt('เหตุผลที่ไม่ผ่าน:') || ''; if (reason === '') return }
    const res = await fetch(`${API}/admin/velamove/entries/${id}/status`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...adminHeaders() },
      body: JSON.stringify({ status, reason }),
    })
    if (onAdminUnauthorized(res)) return
    load()
  }
  const saveViews = async (id: string) => {
    const dd = draft[id]; if (!dd || dd.views === '') return
    const res = await fetch(`${API}/admin/velamove/entries/${id}/views`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...adminHeaders() },
      body: JSON.stringify({ kind: dd.final ? 'final' : 'latest', views: parseInt(dd.views, 10), screenshot_url: dd.shot || undefined }),
    })
    if (onAdminUnauthorized(res)) return
    setDraft(p => ({ ...p, [id]: { views: '', final: false, shot: '' } }))
    load()
  }
  const refreshAuto = async () => {
    setRefreshMsg('กำลังดึงยอดจาก TikTok…')
    try {
      const res = await fetch(`${API}/admin/velamove/refresh-views`, { method: 'POST', headers: adminHeaders() })
      if (onAdminUnauthorized(res)) return
      const d = await res.json().catch(() => ({}))
      setRefreshMsg(`อัปเดต ${d.updated ?? 0} · อ่านไม่ได้ ${d.failed ?? 0} / ทั้งหมด ${d.total ?? 0}`)
      load()
    } catch { setRefreshMsg('ดึงไม่สำเร็จ') }
  }
  const exportCsv = async () => {
    const res = await fetch(`${API}/admin/velamove/export.csv`, { headers: adminHeaders() })
    if (onAdminUnauthorized(res)) return
    const blob = await res.blob(); const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'velamove_entries.csv'; a.click(); URL.revokeObjectURL(url)
  }

  if (!ready) return null
  const dr = (id: string) => draft[id] || { views: '', final: false, shot: '' }

  return (
    <div style={{ maxWidth: 820, margin: '0 auto', padding: '16px', color: C.brown }}>
      <AdminNav />
      <h1 style={{ fontSize: 22, fontWeight: 900, margin: '12px 0' }}>🏃 VeLAMove — ผลงานที่ส่ง</h1>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
        {FILTERS.map(([k, l]) => (
          <button key={k} onClick={() => setFilter(k)} style={{
            padding: '7px 14px', borderRadius: 999, border: `1px solid ${filter === k ? C.orange : C.line}`,
            background: filter === k ? C.orange : '#fff', color: filter === k ? '#fff' : C.brown, fontWeight: 700, cursor: 'pointer',
          }}>{l}</button>
        ))}
        <button onClick={load} style={ghost}>รีเฟรช</button>
        <button onClick={refreshAuto} style={{ ...ghost, marginLeft: 'auto' }}>↻ ดึงยอดอัตโนมัติ</button>
        <button onClick={exportCsv} style={ghost}>⬇ Export CSV</button>
      </div>
      {refreshMsg && <p style={{ fontSize: 12, color: C.muted, margin: '0 0 10px' }}>{refreshMsg}</p>}

      {loading && <p style={{ color: C.muted }}>กำลังโหลด…</p>}
      {!loading && rows.length === 0 && <p style={{ color: C.muted }}>ไม่มีรายการ</p>}

      {rows.map(e => (
        <div key={e.id} style={{ border: `1px solid ${C.line}`, borderRadius: 12, padding: '12px 14px', margin: '8px 0', background: '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <div>
              <b>{e.display_name}</b> {e.tiktok_handle ? <span style={{ color: C.muted }}>@{e.tiktok_handle}</span> : null}
              {e.is_test && <span style={{ marginLeft: 6, fontSize: 11, background: '#8a6d3b', color: '#fff', padding: '1px 6px', borderRadius: 6 }}>test</span>}
              <div style={{ fontSize: 12, color: C.muted }}>โพสต์ {d(e.posted_at)} · วัดผล {d(e.measure_at)} · โทร {e.phone || '-'}{e.spark_code ? ` · spark:${e.spark_code}` : ''}</div>
            </div>
            <span style={{ fontWeight: 800, fontSize: 13, color: e.status === 'rejected' ? C.red : e.status === 'pending' ? '#8a6d3b' : C.green }}>{e.status}</span>
          </div>
          <div style={{ fontSize: 13, margin: '6px 0' }}>
            <a href={e.tiktok_url} target="_blank" rel="noopener noreferrer" style={{ color: C.orange, wordBreak: 'break-all' }}>{e.tiktok_url}</a>
          </div>
          <div style={{ fontSize: 13, color: C.muted }}>ยอดล่าสุด: {e.views_latest?.toLocaleString() ?? '-'} · ยอดสุดท้าย: {e.views_final?.toLocaleString() ?? '-'}</div>
          {e.reject_reason && <div style={{ fontSize: 13, color: C.red }}>เหตุผล: {e.reject_reason}</div>}

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10, alignItems: 'center' }}>
            {e.status !== 'approved' && <button onClick={() => setStatus(e.id, 'approved')} style={{ ...act, background: C.green }}>อนุมัติ</button>}
            {e.status !== 'rejected' && <button onClick={() => setStatus(e.id, 'rejected')} style={{ ...act, background: C.red }}>ตัดสิทธิ์</button>}
            <input placeholder="ยอดวิว" inputMode="numeric" value={dr(e.id).views}
              onChange={ev => setDraft(p => ({ ...p, [e.id]: { ...dr(e.id), views: ev.target.value } }))}
              style={{ width: 90, padding: '6px 8px', border: `1px solid ${C.line}`, borderRadius: 8 }} />
            <input placeholder="ลิงก์แคปหน้าจอ (final)" value={dr(e.id).shot}
              onChange={ev => setDraft(p => ({ ...p, [e.id]: { ...dr(e.id), shot: ev.target.value } }))}
              style={{ flex: 1, minWidth: 130, padding: '6px 8px', border: `1px solid ${C.line}`, borderRadius: 8 }} />
            <label style={{ fontSize: 13, display: 'flex', gap: 4, alignItems: 'center' }}>
              <input type="checkbox" checked={dr(e.id).final} onChange={ev => setDraft(p => ({ ...p, [e.id]: { ...dr(e.id), final: ev.target.checked } }))} /> ยอดสุดท้าย
            </label>
            <button onClick={() => saveViews(e.id)} style={{ ...act, background: C.brown }}>บันทึกยอด</button>
          </div>
        </div>
      ))}
    </div>
  )
}

const ghost: React.CSSProperties = { padding: '7px 12px', borderRadius: 8, border: `1px solid ${C.line}`, background: '#fff', color: C.brown, fontWeight: 700, cursor: 'pointer' }
const act: React.CSSProperties = { color: '#fff', fontWeight: 700, fontSize: 13, padding: '7px 12px', borderRadius: 8, border: 0, cursor: 'pointer' }
