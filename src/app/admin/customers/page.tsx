'use client'
import { useState, useEffect, useCallback } from 'react'
import { useAdminAuth } from '@/components/useAdminAuth'
import { adminHeaders, onAdminUnauthorized } from '@/components/auth'
import AdminNav from '@/components/AdminNav'

const API       = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'

type Customer = {
  id: number
  phone: string | null
  name: string | null
  display_name: string | null
  notify_channel: string | null
  vip_discount_pct: number
  first_order_used: boolean
  has_line: boolean
  is_referrer?: boolean
  ref_code?: string | null
  created_at: string
}

export default function CustomersPage() {
  const ready = useAdminAuth()
  const [q, setQ]           = useState('')
  const [rows, setRows]     = useState<Customer[]>([])
  const [loading, setLoad]  = useState(true)
  const [saving, setSaving] = useState<number | null>(null)
  const [refBusy, setRefBusy] = useState<number | null>(null)
  const [pointBusy, setPointBusy] = useState<number | null>(null)
  const [backfilling, setBackfilling] = useState(false)
  const [draft, setDraft]   = useState<Record<number, number>>({})
  const [msg, setMsg]       = useState('')

  const load = useCallback(async (query = '') => {
    setLoad(true)
    try {
      const res  = await fetch(`${API}/admin/customers?q=${encodeURIComponent(query)}`, {
        headers: adminHeaders(),
      })
      if (onAdminUnauthorized(res)) return
      const data = await res.json()
      const list: Customer[] = data.customers || []
      setRows(list)
      setDraft(Object.fromEntries(list.map(c => [c.id, c.vip_discount_pct || 0])))
    } catch { setRows([]) }
    finally { setLoad(false) }
  }, [])

  useEffect(() => { if (ready) load('') }, [ready, load])

  const saveVip = async (c: Customer) => {
    const pct = Math.max(0, Math.min(100, Math.round(draft[c.id] ?? 0)))
    setSaving(c.id); setMsg('')
    try {
      const res = await fetch(`${API}/admin/customers/vip`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ id: c.id, vip_discount_pct: pct }),
      })
      if (!res.ok) throw new Error((await res.json()).detail || 'error')
      setRows(rs => rs.map(r => r.id === c.id ? { ...r, vip_discount_pct: pct } : r))
      setMsg(`✓ บันทึก VIP ${pct}% ให้ ${c.name || c.display_name || c.phone} แล้ว`)
    } catch (e: unknown) {
      setMsg(`✗ ${e instanceof Error ? e.message : 'บันทึกไม่สำเร็จ'}`)
    } finally { setSaving(null) }
  }

  const makeReferrer = async (c: Customer) => {
    if (!c.phone) { setMsg('✗ ลูกค้าคนนี้ยังไม่มีเบอร์โทร'); return }
    if (!confirm(`ตั้ง ${c.name || c.display_name || c.phone} เป็นผู้แนะนำ?\nระบบจะออกลิงก์ referral ให้`)) return
    setRefBusy(c.id); setMsg('')
    try {
      const res = await fetch(`${API}/admin/referral/add-referrer`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ phone: c.phone }),
      })
      const d = await res.json()
      if (!res.ok) throw new Error(d.detail || 'error')
      setRows(rs => rs.map(r => r.id === c.id ? { ...r, is_referrer: true, ref_code: d.ref_code } : r))
      setMsg(`✓ ตั้งผู้แนะนำแล้ว — ลิงก์: ${d.link}`)
    } catch (e: unknown) {
      setMsg(`✗ ${e instanceof Error ? e.message : 'ไม่สำเร็จ'}`)
    } finally { setRefBusy(null) }
  }

  const addPoints = async (c: Customer) => {
    if (!c.phone) { setMsg('✗ ลูกค้าคนนี้ยังไม่มีเบอร์โทร'); return }
    const name = c.name || c.display_name || c.phone
    const amtStr = prompt(`ปรับแต้มให้ ${name}\nใส่จำนวนแต้ม  (+ เพิ่ม / - ลด)\nเช่น  44  หรือ  -10`)
    if (amtStr === null) return
    const delta = parseFloat(amtStr)
    if (!delta || isNaN(delta)) { setMsg('✗ จำนวนแต้มไม่ถูกต้อง'); return }
    const reason = prompt('เหตุผล (ลูกค้าจะเห็นข้อความนี้ในประวัติแต้ม)', 'แต้มออเดอร์เก่าก่อนเข้าระบบ')
    if (reason === null) return
    if (!reason.trim()) { setMsg('✗ ต้องใส่เหตุผล'); return }
    setPointBusy(c.id); setMsg('')
    try {
      const res = await fetch(`${API}/admin/points/adjust`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ phone: c.phone, delta, reason: reason.trim() }),
      })
      const d = await res.json()
      if (!res.ok) throw new Error(d.detail || 'error')
      const balTxt = (d.balance ?? null) !== null ? ` — ยอดรวมตอนนี้ ${d.balance} แต้ม` : ''
      setMsg(`✓ ${delta > 0 ? 'เพิ่ม' : 'ลด'}แต้ม ${Math.abs(delta)} ให้ ${name} แล้ว${balTxt}`)
    } catch (e: unknown) {
      setMsg(`✗ ${e instanceof Error ? e.message : 'ไม่สำเร็จ'}`)
    } finally { setPointBusy(null) }
  }

  const backfillPoints = async () => {
    if (!confirm('คำนวณแต้มย้อนหลังให้ออเดอร์เว็บที่ชำระแล้วทุกใบ?\n(รันซ้ำได้ ไม่ทำให้แต้มซ้ำ)')) return
    setBackfilling(true); setMsg('')
    try {
      const res = await fetch(`${API}/admin/backfill-points`, {
        method: 'POST', headers: adminHeaders(),
      })
      const d = await res.json()
      if (!res.ok) throw new Error(d.detail || 'error')
      setMsg(`✓ คำนวณแต้มย้อนหลังเสร็จ — เช็ค ${d.checked} ออเดอร์ที่ชำระแล้ว`)
    } catch (e: unknown) {
      setMsg(`✗ ${e instanceof Error ? e.message : 'ไม่สำเร็จ'}`)
    } finally { setBackfilling(false) }
  }

  if (!ready) return null

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '24px 16px' }}>
      <AdminNav />

      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#3B2B23' }}>จัดการลูกค้า</h2>
          <p style={{ fontSize: 13, color: '#8C7B6E' }}>
            ตั้ง % ส่วนลด VIP ต่อคน (คิดจากราคาตั้ง) — ระบบเลือกส่วนลดที่ทำให้จ่ายน้อยกว่าเทียบกับโปรลูกค้าใหม่ 50%
          </p>
        </div>
        <button onClick={backfillPoints} disabled={backfilling}
          style={{ padding: '10px 14px', borderRadius: 10, border: '2px solid #B8860B', background: '#FFF6DA',
            color: '#8A6400', fontWeight: 700, fontSize: 13, cursor: 'pointer', whiteSpace: 'nowrap' }}>
          {backfilling ? 'กำลังคำนวณ...' : '🔄 คำนวณแต้มย้อนหลัง'}
        </button>
      </div>

      <form onSubmit={e => { e.preventDefault(); load(q) }}
        style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <input value={q} onChange={e => setQ(e.target.value)}
          placeholder="ค้นหาเบอร์ / ชื่อลูกค้า"
          style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: '2px solid #D8D0C5', fontSize: 14 }} />
        <button type="submit"
          style={{ padding: '10px 18px', borderRadius: 10, border: 'none', background: '#D64B2A', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
          ค้นหา
        </button>
      </form>

      {msg && (
        <div style={{ padding: '8px 12px', borderRadius: 8, marginBottom: 12, fontSize: 13,
          background: msg.startsWith('✓') ? '#E6F4EA' : '#FDE8E4',
          color: msg.startsWith('✓') ? '#1C7A46' : '#B23A2A' }}>{msg}</div>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', color: '#8C7B6E', padding: 40 }}>กำลังโหลด...</p>
      ) : rows.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#8C7B6E', padding: 40 }}>ไม่พบลูกค้า</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {rows.map(c => {
            const changed = (draft[c.id] ?? 0) !== (c.vip_discount_pct || 0)
            return (
              <div key={c.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap',
                background: '#fff', border: '1px solid #EAE3D9', borderRadius: 12, padding: '12px 14px',
              }}>
                <div style={{ flex: '1 1 220px', minWidth: 200 }}>
                  <div style={{ fontWeight: 700, color: '#3B2B23' }}>
                    {c.name || c.display_name || '(ไม่มีชื่อ)'}
                    {c.vip_discount_pct > 0 && (
                      <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 800, color: '#B8860B',
                        background: '#FFF6DA', border: '1px solid #E6C24A', borderRadius: 6, padding: '1px 7px' }}>
                        VIP {c.vip_discount_pct}%
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: '#8C7B6E', fontFamily: 'monospace' }}>
                    {c.phone || '-'}
                    {c.has_line && <span style={{ marginLeft: 8, color: '#06C755' }}>● LINE</span>}
                    {!c.has_line && <span style={{ marginLeft: 8, color: '#B0A79B' }}>● SMS</span>}
                    {c.first_order_used && <span style={{ marginLeft: 8, color: '#B0A79B' }}>ใช้โปรใหม่แล้ว</span>}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input type="number" min={0} max={100} value={draft[c.id] ?? 0}
                    onChange={e => setDraft(d => ({ ...d, [c.id]: parseInt(e.target.value || '0', 10) }))}
                    style={{ width: 72, padding: '8px 10px', borderRadius: 8, border: '2px solid #D8D0C5',
                      fontSize: 15, textAlign: 'center', fontWeight: 700 }} />
                  <span style={{ color: '#8C7B6E', fontWeight: 700 }}>%</span>
                  <button onClick={() => saveVip(c)} disabled={!changed || saving === c.id}
                    style={{ padding: '8px 14px', borderRadius: 8, border: 'none', fontWeight: 700, fontSize: 13,
                      cursor: changed ? 'pointer' : 'default',
                      background: changed ? '#1C7A46' : '#E0DAD0', color: changed ? '#fff' : '#9C9388' }}>
                    {saving === c.id ? '...' : 'บันทึก'}
                  </button>
                  {c.is_referrer ? (
                    <span title={c.ref_code || ''} style={{ fontSize: 11, fontWeight: 800, color: '#1C7A46',
                      background: '#E6F4EA', border: '1px solid #A9D6BB', borderRadius: 6, padding: '4px 8px', whiteSpace: 'nowrap' }}>
                      ผู้แนะนำ · {c.ref_code || ''}
                    </span>
                  ) : (
                    <button onClick={() => makeReferrer(c)} disabled={refBusy === c.id || !c.phone}
                      style={{ padding: '8px 12px', borderRadius: 8, border: '2px solid #D64B2A', fontWeight: 700, fontSize: 12,
                        cursor: c.phone ? 'pointer' : 'default', background: '#FFF5F3', color: '#D64B2A', whiteSpace: 'nowrap' }}>
                      {refBusy === c.id ? '...' : '+ ผู้แนะนำ'}
                    </button>
                  )}
                  <button onClick={() => addPoints(c)} disabled={pointBusy === c.id || !c.phone}
                    title="ปรับแต้มมือ (เพิ่ม/ลด) — บันทึกเป็น 'ปรับแต้มโดยร้าน' ลูกค้าเห็นในประวัติ"
                    style={{ padding: '8px 12px', borderRadius: 8, border: '2px solid #B8860B', fontWeight: 700, fontSize: 12,
                      cursor: c.phone ? 'pointer' : 'default', background: '#FFF6DA', color: '#8A6400', whiteSpace: 'nowrap' }}>
                    {pointBusy === c.id ? '...' : '+ แต้ม'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
