'use client'
import { useState, useRef, useCallback } from 'react'
import { useAdminAuth } from '@/components/useAdminAuth'
import { adminHeaders, onAdminUnauthorized } from '@/components/auth'
import AdminNav from '@/components/AdminNav'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'

type ImportResult = {
  success: boolean
  filename: string
  message: string
  imported: {
    orders: number; shipping: number; tracking_added: number; tracking_list: string[]
    accounting?: number; daily_summary?: number
  }
}
type PreviewItem = {
  order_id: string; customer?: string; channel?: string; status?: string
  sku?: string; qty?: number; points: number; ml: number; unknown: string[]
}
type ImportPreview = {
  count: number; total_points: number
  unknown: { name: string; count: number }[]
  items: PreviewItem[]
}

export default function UploadPage() {
  const ready    = useAdminAuth()
  const [dragging,   setDragging]   = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const [uploading,  setUploading]  = useState(false)
  const [preview,    setPreview]    = useState<ImportPreview | null>(null)
  const [result,     setResult]     = useState<ImportResult | null>(null)
  const [error,      setError]      = useState('')
  const [fileName,   setFileName]   = useState('')
  const [unkMl,      setUnkMl]      = useState<Record<string, string>>({})
  const fileRef    = useRef<HTMLInputElement>(null)
  const currentFile = useRef<File | null>(null)

  // สเต็ป 1: พรีวิว (dry-run) — คำนวณแต้มให้ดูก่อน ยังไม่เขียน DB
  const runPreview = useCallback(async (file: File) => {
    if (!file.name.match(/\.(xlsx|xls)$/)) { setError('รองรับเฉพาะไฟล์ .xlsx หรือ .xls เท่านั้น'); return }
    currentFile.current = file
    setFileName(file.name); setError(''); setResult(null); setPreview(null); setUnkMl({})
    setPreviewing(true)
    try {
      const form = new FormData(); form.append('file', file)
      const res  = await fetch(`${API}/admin/import-preview`, { method: 'POST', headers: adminHeaders(), body: form })
      if (onAdminUnauthorized(res)) return
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'เกิดข้อผิดพลาด')
      setPreview(data)
    } catch (e: any) {
      setError(e.message || 'เชื่อมต่อไม่ได้ กรุณาลองใหม่')
    } finally {
      setPreviewing(false)
    }
  }, [])

  // สเต็ป 2: ยืนยัน import จริง (เขียน DB)
  const confirmImport = useCallback(async () => {
    const file = currentFile.current; if (!file) return
    setUploading(true); setError('')
    try {
      const form = new FormData(); form.append('file', file)
      const res  = await fetch(`${API}/admin/import`, { method: 'POST', headers: adminHeaders(), body: form })
      if (onAdminUnauthorized(res)) return
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'เกิดข้อผิดพลาด')
      setResult(data); setPreview(null)
    } catch (e: any) {
      setError(e.message || 'เชื่อมต่อไม่ได้ กรุณาลองใหม่')
    } finally {
      setUploading(false)
    }
  }, [])

  // แก้ไข: กรอก ml ให้ SKU ที่ยังไม่รู้ขนาด → บันทึกลง sku_volume → พรีวิวใหม่
  const addSkuVolume = useCallback(async (name: string) => {
    const ml = parseInt(unkMl[name] || '', 10)
    if (!ml || ml <= 0) { setError(`กรอก ml (ตัวเลข) ให้ "${name}" ก่อน`); return }
    try {
      const res = await fetch(`${API}/admin/sku-volume`, {
        method: 'POST', headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ sku_key: name, ml, label: name }),
      })
      if (onAdminUnauthorized(res)) return
      if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error(d.detail || 'บันทึกไม่สำเร็จ') }
      if (currentFile.current) await runPreview(currentFile.current)   // คำนวณใหม่ให้เห็นผลทันที
    } catch (e: any) {
      setError(e.message || 'บันทึกไม่สำเร็จ')
    }
  }, [unkMl, runPreview])

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false)
    const file = e.dataTransfer.files[0]; if (file) runPreview(file)
  }, [runPreview])

  const reset = () => { setPreview(null); setResult(null); setFileName(''); setError(''); setUnkMl({}); currentFile.current = null }

  if (!ready) return null
  const busy = previewing || uploading

  return (
    <main className="min-h-screen" style={{ background: '#EDE8DF' }}>
      <div className="max-w-3xl mx-auto px-5 py-10">
        <AdminNav />

        {/* Drop zone — โชว์เฉพาะตอนยังไม่มีพรีวิว/ผล */}
        {!preview && !result && (
          <div
            onDrop={onDrop}
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onClick={() => !busy && fileRef.current?.click()}
            className="relative rounded-3xl border-4 border-dashed p-12 text-center cursor-pointer transition-all"
            style={{ borderColor: dragging ? '#D64B2A' : '#D8D0C5', background: dragging ? '#F5D5CC' : '#F5F1EB' }}>
            <input ref={fileRef} type="file" accept=".xlsx,.xls" className="hidden"
              onChange={e => { const f = e.target.files?.[0]; if (f) runPreview(f) }} />
            {previewing ? (
              <div>
                <div className="w-10 h-10 border-4 rounded-full mx-auto mb-4 animate-spin"
                  style={{ borderColor: '#D8D0C5', borderTopColor: '#D64B2A' }} />
                <p className="font-black text-lg uppercase" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>กำลังคำนวณแต้ม...</p>
                <p className="text-xs font-mono mt-1" style={{ color: '#8C7B6E' }}>{fileName}</p>
              </div>
            ) : (
              <div>
                <div className="text-5xl mb-4">📂</div>
                <p className="font-black text-xl uppercase mb-2" style={{ fontFamily: 'var(--font-display)', color: dragging ? '#D64B2A' : '#3D1F0F' }}>
                  {dragging ? 'วางไฟล์ที่นี่' : 'ลากไฟล์มาวาง'}
                </p>
                <p className="text-sm mb-1" style={{ color: '#8C7B6E' }}>หรือคลิกเพื่อเลือกไฟล์ — ระบบจะคำนวณแต้มให้ตรวจก่อน</p>
                <p className="text-xs font-mono" style={{ color: '#C5BAB0' }}>รองรับ .xlsx, .xls</p>
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="mt-4 px-4 py-3 rounded-2xl border-2" style={{ background: '#F5D5CC', borderColor: '#D64B2A50' }}>
            <p className="text-sm font-medium" style={{ color: '#D64B2A' }}>⚠ {error}</p>
          </div>
        )}

        {/* สเต็ป: พรีวิวแต้ม (ตรวจก่อน import จริง) */}
        {preview && !result && (
          <div className="mt-4 rounded-3xl border-2 overflow-hidden" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
            <div className="px-5 py-4 border-b-2" style={{ borderColor: '#E0D9CE', background: '#FFF9EC' }}>
              <p className="font-black text-lg uppercase" style={{ fontFamily: 'var(--font-display)', color: '#9A7B00' }}>🔎 ตรวจสอบก่อน Import</p>
              <p className="text-xs font-mono mt-0.5" style={{ color: '#8C7B6E' }}>{fileName} · {preview.count} ออเดอร์ · รวมแต้มที่จะได้ <b>{preview.total_points}</b> แต้ม · ยังไม่บันทึกลงระบบ</p>
            </div>

            {/* SKU ไม่รู้ขนาด → กรอก ml แก้ได้ทันที */}
            {preview.unknown.length > 0 && (
              <div className="px-5 py-4 border-b-2" style={{ borderColor: '#E0D9CE', background: '#F5D5CC' }}>
                <p className="text-xs font-black mb-2" style={{ color: '#B4462F' }}>⚠ มี {preview.unknown.length} รายการที่ยังไม่รู้ขนาด (จะได้ 0 แต้ม) — กรอก ml แล้วกดเพิ่ม</p>
                {preview.unknown.map(u => (
                  <div key={u.name} className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs flex-1 truncate" style={{ color: '#3D1F0F' }}>{u.name} <span style={{ color: '#8C7B6E' }}>×{u.count}</span></span>
                    <input value={unkMl[u.name] || ''} onChange={e => setUnkMl(s => ({ ...s, [u.name]: e.target.value.replace(/\D/g, '') }))}
                      placeholder="ml" className="w-20 px-2 py-1 rounded-lg border-2 text-xs text-center"
                      style={{ background: '#EDE8DF', borderColor: '#D8D0C5', color: '#3D1F0F' }} />
                    <button onClick={() => addSkuVolume(u.name)}
                      className="px-3 py-1 rounded-lg text-xs font-black uppercase" style={{ background: '#1A6B3C', color: '#EDE8DF' }}>เพิ่ม</button>
                  </div>
                ))}
              </div>
            )}

            {/* ตารางพรีวิวรายออเดอร์ */}
            <div className="max-h-96 overflow-auto">
              <table className="w-full text-xs">
                <thead className="sticky top-0" style={{ background: '#E0D9CE' }}>
                  <tr style={{ color: '#3D1F0F' }}>
                    <th className="text-left px-3 py-2">ลูกค้า</th>
                    <th className="text-left px-2 py-2">ช่องทาง</th>
                    <th className="text-left px-2 py-2">SKU</th>
                    <th className="text-right px-3 py-2">แต้ม</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.items.map(it => (
                    <tr key={it.order_id} className="border-t" style={{ borderColor: '#E0D9CE', background: it.unknown.length ? '#FBE9E7' : 'transparent' }}>
                      <td className="px-3 py-1.5" style={{ color: '#3D1F0F' }}>{it.customer || '-'}</td>
                      <td className="px-2 py-1.5" style={{ color: '#8C7B6E' }}>{it.channel || '-'}</td>
                      <td className="px-2 py-1.5 max-w-[16rem] truncate" style={{ color: '#8C7B6E' }} title={it.sku}>{it.sku || '-'}</td>
                      <td className="px-3 py-1.5 text-right font-black" style={{ color: it.unknown.length ? '#B4462F' : '#1A6B3C' }}>{it.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-4 border-t-2 flex gap-2" style={{ borderColor: '#E0D9CE' }}>
              <button onClick={reset} className="flex-1 py-2.5 rounded-xl border-2 text-xs font-mono uppercase tracking-wider" style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>ยกเลิก</button>
              <button onClick={confirmImport} disabled={uploading}
                className="flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider" style={{ background: uploading ? '#9CC3AC' : '#1A6B3C', color: '#EDE8DF' }}>
                {uploading ? 'กำลัง Import...' : '✓ ยืนยัน Import จริง'}
              </button>
            </div>
          </div>
        )}

        {/* ผล import จริง */}
        {result && (
          <div className="mt-4 rounded-3xl border-2 overflow-hidden" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
            <div className="px-5 py-4 border-b-2" style={{ borderColor: '#E0D9CE', background: '#C5E8D5' }}>
              <p className="font-black text-lg uppercase" style={{ fontFamily: 'var(--font-display)', color: '#1A6B3C' }}>✓ Import สำเร็จ</p>
              <p className="text-xs font-mono mt-0.5" style={{ color: '#1A6B3C' }}>{result.filename}</p>
            </div>
            <div className="grid grid-cols-5 divide-x-2" style={{ borderColor: '#E0D9CE' }}>
              {[
                { label: 'Orders', value: result.imported.orders },
                { label: 'Shipping', value: result.imported.shipping },
                { label: 'Tracking', value: result.imported.tracking_added },
                { label: 'Accounting', value: result.imported.accounting || 0 },
                { label: 'Daily Sum', value: result.imported.daily_summary || 0 },
              ].map(s => (
                <div key={s.label} className="px-4 py-4 text-center">
                  <p className="text-3xl font-black" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>{s.value}</p>
                  <p className="text-xs font-mono mt-1" style={{ color: '#8C7B6E' }}>{s.label}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-4 border-t-2 flex gap-2" style={{ borderColor: '#E0D9CE' }}>
              <button onClick={reset} className="flex-1 py-2.5 rounded-xl border-2 text-xs font-mono uppercase tracking-wider" style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>อัพโหลดไฟล์ใหม่</button>
            </div>
          </div>
        )}

        {!preview && !result && !busy && (
          <div className="mt-6 px-5 py-4 rounded-2xl border-2" style={{ background: '#F5F1EB', borderColor: '#E0D9CE' }}>
            <p className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: '#C5BAB0' }}>วิธีใช้</p>
            {[
              'เลือกไฟล์ → ระบบคำนวณ "แต้มที่จะได้" ให้ตรวจก่อน (ยังไม่บันทึก)',
              'แถวสีแดง = SKU ยังไม่รู้ขนาด → กรอก ml แล้วกดเพิ่ม ระบบคำนวณใหม่ให้',
              'ตรวจแล้วกด "ยืนยัน Import จริง" ข้อมูลถึงจะเข้าระบบ',
            ].map((t, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <span className="font-mono text-xs flex-shrink-0" style={{ color: '#D64B2A' }}>{i + 1}.</span>
                <p className="text-xs" style={{ color: '#8C7B6E' }}>{t}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
