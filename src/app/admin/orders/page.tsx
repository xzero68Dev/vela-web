'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { useAdminAuth } from '@/components/useAdminAuth'
import { adminHeaders, onAdminUnauthorized } from '@/components/auth'
import AdminNav from '@/components/AdminNav'
import AddressForm, { AddressData } from '@/components/AddressForm'

const SB_URL    = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SB_KEY    = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
const API       = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'
const PAGE_SIZE = 20

type Order = {
  order_id: string; order_date: string; ship_date?: string
  customer: string; phone: string; province: string; zip?: string
  full_address: string; sku: string; qty: number
  channel: string; status: string
  slip_url?: string; paid_at?: string; note?: string; total?: number
  preferred_carrier?: string
  gift_items?: { sku?: string; name?: string; qty?: number }[]
  promo_codes?: string[]
  trackings?: { tracking?: string; carrier?: string; ship_date?: string }[]
}
type ShipInfo = { tracking?: string; carrier?: string }

const CARRIER_CHIP: Record<string, { label: string; bg: string; fg: string }> = {
  flash: { label: '⚡ Flash',    bg: '#FEF3C7', fg: '#B45309' },
  post:  { label: '📮 ไปรษณีย์', bg: '#FEE2E2', fg: '#B91C1C' },
  kex:   { label: '📦 KEX',      bg: '#FFEDD5', fg: '#C2410C' },
  self:  { label: '🚚 ส่งเอง',   bg: '#E2E8F0', fg: '#475569' },
}

const STATUS_COLOR: Record<string, { bg: string; text: string }> = {
  'รอชำระเงิน':   { bg: '#F5E6C0', text: '#854F0B' },
  'ชำระแล้ว':     { bg: '#C5E8D5', text: '#1A6B3C' },
  'เตรียมจัดส่ง': { bg: '#E4DBF5', text: '#5B3A9B' },
  'จัดส่งแล้ว':   { bg: '#D0E8F5', text: '#1A5C8F' },
  'จัดส่งสำเร็จ': { bg: '#C5E8D5', text: '#1A6B3C' },
  'ตีกลับ':       { bg: '#F5D5CC', text: '#D64B2A' },
}

function Badge({ status }: { status: string }) {
  const c = STATUS_COLOR[status] || { bg: '#E0D9CE', text: '#8C7B6E' }
  return <span className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: c.bg, color: c.text }}>{status}</span>
}

export default function AdminOrdersPage() {
  const ready = useAdminAuth()
  const [orders,    setOrders]    = useState<Order[]>([])
  const [shipping,  setShipping]  = useState<Record<string, ShipInfo>>({})
  const [loading,   setLoading]   = useState(true)
  const [tab,       setTab]       = useState<'web' | 'shopee'>('web')
  const [carrierFilter, setCarrierFilter] = useState<'all' | 'flash' | 'post' | 'kex' | 'self'>('all')
  const [selected,  setSelected]  = useState<Order | null>(null)
  const [search,    setSearch]    = useState('')
  const [statusFilter, setStatusFilter] = useState('ทั้งหมด')
  const [sortBy,    setSortBy]    = useState<'created_at' | 'order_date'>('created_at')
  const [page,      setPage]      = useState(1)
  const [shipForm,  setShipForm]  = useState({ tracking: '', carrier: 'POST SABUY', cost: '', weight: '' })
  const [acting,    setActing]    = useState(false)
  const [printSel,  setPrintSel]  = useState<Set<string>>(new Set())
  const [updated,   setUpdated]   = useState('')
  const [sendSms,   setSendSms]   = useState(true)
  const [receiptOrder, setReceiptOrder] = useState<Order | null>(null)
  const [receiptTotal, setReceiptTotal] = useState('')
  const [receiptItems, setReceiptItems] = useState<{ name: string; qty: number; unit_price: string }[]>([])
  const [receiptBusy,  setReceiptBusy]  = useState(false)
  const [receiptResult, setReceiptResult] = useState<{ receipt_url: string; pdf_url: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [addMore, setAddMore] = useState(false)                 // เพิ่มเลขพัสดุอีก (ออเดอร์เดียวหลายแทรก)
  const [deliveryFile, setDeliveryFile] = useState<File | null>(null)
  const [deliveryPreview, setDeliveryPreview] = useState('')
  const [deliveryUrl, setDeliveryUrl]   = useState('')
  const [photoBusy, setPhotoBusy]       = useState(false)

  // เลขพัสดุทั้งหมดของออเดอร์ (บางออเดอร์มีหลายแทรก) — join มากับ order จาก backend
  const trkList = (o?: Order | null): { tracking?: string; carrier?: string; ship_date?: string }[] => {
    if (!o) return []
    const t = o.trackings
    if (Array.isArray(t) && t.length) return t.filter(x => x.tracking && x.tracking !== '-')
    return (o as any).tracking && (o as any).tracking !== '-' ? [{ tracking: (o as any).tracking, carrier: (o as any).carrier }] : []
  }

  const resetDeliveryPhoto = () => { setDeliveryFile(null); setDeliveryPreview(''); setDeliveryUrl('') }

  const uploadDeliveryPhoto = async (file: File): Promise<string> => {
    const ext  = (file.name.split('.').pop() || 'jpg').toLowerCase()
    const path = `delivery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const res  = await fetch(`${SB_URL}/storage/v1/object/slips/${path}`, {
      method: 'POST',
      headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': file.type || 'image/jpeg' },
      body: file,
    })
    if (!res.ok) throw new Error(await res.text())
    return `${SB_URL}/storage/v1/object/public/slips/${path}`
  }

  const fetchOrders = useCallback(async (): Promise<Order[]> => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/admin/orders-list?sort=${sortBy}&limit=1000`, { headers: adminHeaders() })
      if (onAdminUnauthorized(res)) return []
      const payload = await res.json()
      const list: Order[] = Array.isArray(payload?.orders) ? payload.orders : []
      setOrders(list)
      // เลขพัสดุ join มากับ order แล้วจาก backend
      const map: Record<string, ShipInfo> = {}
      list.forEach((o: any) => { if (o.tracking) map[o.order_id] = { tracking: o.tracking, carrier: o.carrier } })
      setShipping(map)
      setUpdated(new Date().toLocaleTimeString('th-TH'))
      return list
    } finally { setLoading(false) }
  }, [sortBy])

  useEffect(() => { if (ready) fetchOrders() }, [ready, fetchOrders])
  useEffect(() => { setPage(1) }, [tab, carrierFilter, search, statusFilter])

  // ── สร้างออเดอร์เอง (ลูกค้าสั่งตรงทางไลน์) ──
  const [createOpen, setCreateOpen] = useState(false)
  const [createBusy, setCreateBusy] = useState(false)
  const [prodList,   setProdList]   = useState<any[]>([])
  const emptyAddr: AddressData = { name: '', phone: '', full_address: '', subdistrict: '', district: '', province: '', zip: '', is_default: false }
  const [cAddr, setCAddr] = useState<AddressData>(emptyAddr)
  const [cForm, setCForm] = useState({
    note: '', status: 'ชำระแล้ว', total: '', tracking: '', carrier: 'POST SABUY', shipping_cost: '',
  })
  const [cItems, setCItems] = useState<{ sku: string; name: string; qty: number; price: number }[]>([])
  // สั่งเอง: พิมพ์เบอร์ครบ 10 หลัก → ดึงชื่อ/ที่อยู่ลูกค้าเก่ามาเติมอัตโนมัติ
  const [cAddrKey,  setCAddrKey]  = useState(0)   // bump เพื่อ remount AddressForm ให้โชว์ค่าที่เติม
  const [lookupMsg, setLookupMsg] = useState('')
  const lastLookupPhone = useRef('')
  useEffect(() => {
    if (!createOpen) return
    const ph = (cAddr.phone || '').replace(/\D/g, '')
    if (ph.length !== 10) { setLookupMsg(''); return }
    if (lastLookupPhone.current === ph) return
    const t = setTimeout(async () => {
      lastLookupPhone.current = ph
      try {
        const res = await fetch(`${API}/admin/customer-lookup?phone=${ph}`, { headers: adminHeaders() })
        if (!res.ok) return
        const d = await res.json()
        if (!d.found) { setLookupMsg('ลูกค้าใหม่ (ไม่พบในระบบ)'); return }
        setCAddr(prev => ({
          ...prev,
          name:         prev.name         || d.name         || '',
          full_address: prev.full_address || d.full_address || '',
          province:     prev.province     || d.province     || '',
          zip:          prev.zip          || (d.zip ? String(d.zip) : ''),
        }))
        setCAddrKey(k => k + 1)
        setLookupMsg(`✓ ดึงข้อมูลลูกค้าเก่าแล้ว (เคยสั่ง ${d.order_count || 0} ครั้ง) — แก้ได้ถ้าต้องการ`)
      } catch {}
    }, 450)
    return () => clearTimeout(t)
  }, [cAddr.phone, createOpen])
  // รวมที่อยู่เป็นบรรทัดเดียว (กทม.ใช้ แขวง/เขต, ตจว.ใช้ ต./อ.)
  const buildFullAddr = (a: AddressData) => {
    const bkk = (a.province || '').includes('กรุงเทพ')
    const sub = a.subdistrict ? `${bkk ? 'แขวง' : 'ต.'}${a.subdistrict}` : ''
    const dis = a.district ? `${bkk ? 'เขต' : 'อ.'}${a.district}` : ''
    return [a.full_address, sub, dis].filter(Boolean).join(' ')
  }
  const cSku = cItems.map(i => `${i.name} x${i.qty}`).join(', ')
  const cQty = cItems.reduce((s, i) => s + i.qty, 0)
  const cSug = cItems.reduce((s, i) => s + i.price * i.qty, 0)

  const openCreate = async () => {
    setCAddr(emptyAddr)
    setCForm({ note: '', status: 'ชำระแล้ว', total: '', tracking: '', carrier: 'POST SABUY', shipping_cost: '' })
    setCItems([]); setCreateOpen(true)
    setLookupMsg(''); lastLookupPhone.current = ''; setCAddrKey(k => k + 1)
    if (!prodList.length) {
      try { const r = await fetch(`${API}/products`); const d = await r.json(); setProdList(Array.isArray(d.products) ? d.products : []) } catch {}
    }
  }
  const addCItem = (sku: string) => {
    const p = prodList.find(x => String(x.sku || '') === sku); if (!p) return
    setCItems(a => {
      const ex = a.find(i => i.sku === sku)
      if (ex) return a.map(i => i.sku === sku ? { ...i, qty: i.qty + 1 } : i)
      return [...a, { sku: String(p.sku), name: p.name || p.sku, qty: 1, price: Number(p.price_discounted || p.price || 0) }]
    })
  }
  const submitCreate = async () => {
    if (!cAddr.name.trim()) { alert('กรุณาใส่ชื่อลูกค้า'); return }
    const total = cForm.total.trim() ? Number(cForm.total) : cSug
    setCreateBusy(true)
    try {
      const res = await fetch(`${API}/admin/create-order`, {
        method: 'POST', headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          customer: cAddr.name.trim(), phone: (cAddr.phone || '').trim().replace(/\D/g, ''),
          full_address: buildFullAddr(cAddr), province: (cAddr.province || '').trim(), zip: (cAddr.zip || '').trim(),
          note: cForm.note.trim(), sku: cSku, qty: cQty, items: cItems.map(i => ({ sku: i.sku, qty: i.qty })),
          total, status: cForm.status,
          tracking: cForm.tracking.trim(), carrier: cForm.carrier,
          shipping_cost: cForm.shipping_cost.trim() ? Number(cForm.shipping_cost) : undefined,
        }),
      })
      if (onAdminUnauthorized(res)) return
      const d = await res.json().catch(() => ({}))
      if (!res.ok) { alert(`สร้างไม่สำเร็จ: ${d.detail || 'error'}`); return }
      setCreateOpen(false)
      await fetchOrders()
      alert(`✅ สร้างออเดอร์ ${d.order_id} แล้ว${d.tracking ? ` + แทรก ${d.tracking}` : ''}`)
    } finally { setCreateBusy(false) }
  }

  // ── ส่งข้อความ custom หาลูกค้า (แจ้งชะลอส่ง/น้ำท่วม ฯลฯ) ──
  const [msgOpen,   setMsgOpen]   = useState(false)
  const [msgText,   setMsgText]   = useState('')
  const [msgChannel, setMsgChannel] = useState<'auto' | 'line' | 'sms'>('auto')
  const [msgBusy,   setMsgBusy]   = useState(false)
  const FLOOD_MSG = 'สวัสดีค่ะ VeLA Cold Brew นะคะ 🙏 เนื่องจากพื้นที่จัดส่งของลูกค้ากำลังมีน้ำท่วม ขนส่งยังนำส่งได้ไม่ปลอดภัย ทางร้านขอชะลอการจัดส่งไว้ชั่วคราวเพื่อกันพัสดุเสียหายค่ะ ออเดอร์ของลูกค้ายังอยู่ครบ พร้อมส่งทันทีเมื่อสถานการณ์คลี่คลาย หรือถ้าต้องการเปลี่ยนที่อยู่/เลื่อนวันส่ง แจ้งได้เลยนะคะ ขอบคุณที่เข้าใจค่ะ 💛'
  const sendMsg = async () => {
    if (!selected) return
    if (!msgText.trim()) { alert('พิมพ์ข้อความก่อนส่ง'); return }
    if (!confirm(`ส่งข้อความหา ${selected.customer} ทาง ${msgChannel === 'sms' ? 'SMS (เสียเครดิต)' : msgChannel === 'line' ? 'LINE' : 'อัตโนมัติ (LINE ก่อน)'}?`)) return
    setMsgBusy(true)
    try {
      const res = await fetch(`${API}/admin/notify-customer`, {
        method: 'POST', headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ order_id: selected.order_id, message: msgText.trim(), channel: msgChannel }),
      })
      if (onAdminUnauthorized(res)) return
      const d = await res.json().catch(() => ({}))
      if (!res.ok) { alert(`ส่งไม่สำเร็จ: ${d.detail || 'error'}`); return }
      setMsgOpen(false)
      alert(`✅ ส่งข้อความแล้ว (ทาง ${d.sent_via === 'line' ? 'LINE' : 'SMS'})`)
    } finally { setMsgBusy(false) }
  }

  const confirmPayment = async (o: Order) => {
    setActing(true)
    try {
      const res = await fetch(`${API}/admin/confirm-payment?order_id=${encodeURIComponent(o.order_id)}`, {
        method: 'POST', headers: adminHeaders(),
      })
      if (!res.ok) { alert(`ยืนยันไม่สำเร็จ: ${await res.text()}`); return }
      await fetchOrders()
      setSelected(prev => prev ? { ...prev, status: 'ชำระแล้ว' } : null)
    } finally { setActing(false) }
  }

  const sendPaymentSms = async (o: Order) => {
    const ph = (o.phone || '').trim()
    if (!ph || ph === '-' || ph.length < 9) { alert('ออเดอร์นี้ไม่มีเบอร์โทรที่ส่ง SMS ได้'); return }
    if (!confirm(`ส่ง SMS แจ้งชำระเงินไปที่ ${ph}?\n(มีค่าส่ง SMS ต่อครั้ง)`)) return
    setActing(true)
    try {
      const res  = await fetch(`${API}/admin/send-payment-sms`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ order_id: o.order_id }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { alert(`ส่ง SMS ไม่สำเร็จ: ${data.detail || 'error'}`); return }
      alert(`✅ ส่ง SMS แจ้งชำระเงินไปที่ ${data.phone || ph} แล้ว`)
    } finally { setActing(false) }
  }

  const togglePrint = (id: string) => setPrintSel(prev => {
    const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n
  })
  const printSelected = () => {
    if (!printSel.size) return
    window.open(`/admin/labels/print?ids=${Array.from(printSel).join(',')}`, '_blank')
  }

  const addShipping = async (o: Order) => {
    if (!shipForm.tracking.trim() && shipForm.carrier !== 'ส่งเอง') { alert('กรุณาใส่เลข tracking'); return }
    setActing(true)
    try {
      const res = await fetch(`${API}/admin/add-shipping`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          order_id: o.order_id,
          tracking: shipForm.tracking.trim().toUpperCase(),
          carrier:  shipForm.carrier,
          shipping_cost: shipForm.cost.trim() ? Number(shipForm.cost) : undefined,
          weight_g:      shipForm.weight.trim() ? Number(shipForm.weight) : undefined,
        }),
      })
      if (!res.ok) { alert(`เพิ่มการจัดส่งไม่สำเร็จ: ${await res.text()}`); return }
      // ส่งเอง (ไม่มีเลข/"-") → "จัดส่งแล้ว" เลย; มีเลขจริง → "เตรียมจัดส่ง" (cron เลื่อนเป็นจัดส่งแล้วตอนขนส่งรับพัสดุ)
      const isSelfDelivery = !shipForm.tracking.trim() || shipForm.tracking.trim() === '-'
      setShipForm({ tracking: '', carrier: 'POST SABUY', cost: '', weight: '' })
      setAddMore(false)
      const list = await fetchOrders()
      const fresh = list.find(x => x.order_id === o.order_id)
      setSelected(fresh || { ...o, status: isSelfDelivery ? 'จัดส่งแล้ว' : 'เตรียมจัดส่ง' })
    } finally { setActing(false) }
  }

  const fixTracking = async (orderId: string, current?: string) => {
    const nt = window.prompt(`แก้เลขพัสดุ ${orderId}\nเลขปัจจุบัน: ${current || '-'}\n\nใส่เลขพัสดุที่ถูกต้อง:`, current || '')
    if (nt === null) return
    const tracking = nt.trim().toUpperCase()
    if (!tracking) { alert('ต้องใส่เลขพัสดุ'); return }
    if (tracking === (current || '').toUpperCase()) { alert('เลขเดิม ไม่ได้เปลี่ยน'); return }
    if (!confirm(`แก้เลขพัสดุเป็น ${tracking}?\nระบบจะยิงแจ้งเตือนเลขใหม่ให้ลูกค้าด้วย`)) return
    setActing(true)
    try {
      const res = await fetch(`${API}/admin/fix-tracking`, {
        method: 'POST',
        headers: adminHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ order_id: orderId, tracking }),
      })
      const d = await res.json()
      if (!res.ok) { alert(`แก้ไม่สำเร็จ: ${d.detail || 'error'}`); return }
      const via = d.notified_via === 'line' ? 'LINE' : d.notified_via === 'sms' ? 'SMS' : 'ไม่ได้แจ้ง'
      alert(`✓ แก้เป็น ${d.new_tracking} (${d.carrier})\nแจ้งลูกค้าทาง: ${via}`)
      await fetchOrders()
    } finally { setActing(false) }
  }

  const confirmDelivered = async (o: Order, notify: boolean) => {
    const hasPhoto = !!(deliveryUrl || deliveryFile)
    if (!confirm(`ยืนยันว่าพัสดุ ${o.customer} ส่งถึงแล้ว?${notify ? `\nระบบจะแจ้ง SMS/LINE ลูกค้าทันที${hasPhoto ? ' (แนบรูปการส่งทาง LINE)' : ''}` : '\n(ไม่ส่ง SMS)'}`)) return
    setActing(true)
    try {
      // อัปโหลดรูปการส่งเอง (ถ้ามี) ก่อน แล้วแนบ URL ไปกับการแจ้งลูกค้า
      let photoUrl = deliveryUrl
      if (deliveryFile && !photoUrl) {
        setPhotoBusy(true)
        try { photoUrl = await uploadDeliveryPhoto(deliveryFile); setDeliveryUrl(photoUrl) }
        catch (e: any) { alert(`อัปโหลดรูปไม่สำเร็จ: ${e?.message || e}`); return }
        finally { setPhotoBusy(false) }
      }
      const q = new URLSearchParams({ order_id: o.order_id, notify: String(notify) })
      if (photoUrl) q.set('photo_url', photoUrl)
      const res = await fetch(`${API}/admin/confirm-delivered?${q.toString()}`, {
        method: 'POST', headers: adminHeaders(),
      })
      if (!res.ok) { alert(`ยืนยันไม่สำเร็จ: ${await res.text()}`); return }
      resetDeliveryPhoto()
      const list = await fetchOrders()
      const fresh = list.find(x => x.order_id === o.order_id)
      setSelected(fresh || { ...o, status: 'จัดส่งสำเร็จ' })
    } finally { setActing(false) }
  }

  const syncStatus = async () => {
    if (!confirm('Sync สถานะออเดอร์ให้ตรงกับพัสดุที่ส่งถึงแล้ว?\n(ออเดอร์ที่พัสดุ delivered แล้วจะอัปเดตเป็น "จัดส่งสำเร็จ")')) return
    setActing(true)
    try {
      const res = await fetch(`${API}/admin/sync-order-status`, {
        method: 'POST', headers: adminHeaders(),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) { alert('Sync ไม่สำเร็จ'); return }
      await fetchOrders()
      alert(`Sync เสร็จ — อัปเดต ${data.count ?? 0} ออเดอร์`)
    } finally { setActing(false) }
  }

  // carrier detection — อิงชื่อ carrier + เลข tracking (Flash = TH, KEX = SXF, POST = JM)
  const getCarrier = (o: Order) => {
    const c = (shipping[o.order_id]?.carrier || '').toUpperCase()
    const t = (shipping[o.order_id]?.tracking || '').toUpperCase()
    if (c.includes('FLASH') || t.startsWith('TH')) return 'flash'
    if (c.includes('POST') || c.includes('SABUY') || t.startsWith('JM')) return 'post'
    if (c.includes('KEX') || c.includes('KERRY') || t.startsWith('SXF')) return 'kex'
    return 'self'
  }

  const webOrders    = orders.filter(o => o.channel === 'web')
  const shopeeOrders = orders.filter(o => o.channel !== 'web')
  const shopeeFiltered = carrierFilter === 'all' ? shopeeOrders
    : shopeeOrders.filter(o => getCarrier(o) === carrierFilter)

  const flashCount = shopeeOrders.filter(o => getCarrier(o) === 'flash').length
  const postCount  = shopeeOrders.filter(o => getCarrier(o) === 'post').length
  const kexCount   = shopeeOrders.filter(o => getCarrier(o) === 'kex').length
  const selfCount  = shopeeOrders.filter(o => getCarrier(o) === 'self').length

  const baseList = tab === 'web' ? webOrders : shopeeFiltered
  const statusOptions = ['ทั้งหมด', ...Array.from(new Set(baseList.map(o => o.status)))]
  const filtered = baseList
    .filter(o => statusFilter === 'ทั้งหมด' || o.status === statusFilter)
    .filter(o => !search || o.customer?.includes(search) || o.order_id?.includes(search) || o.phone?.includes(search) || o.sku?.includes(search))

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const webStats = [
    { label: 'รอชำระ',    status: 'รอชำระเงิน',   value: webOrders.filter(o => o.status === 'รอชำระเงิน').length },
    { label: 'ชำระแล้ว',  status: 'ชำระแล้ว',     value: webOrders.filter(o => o.status === 'ชำระแล้ว').length },
    { label: 'เตรียมส่ง', status: 'เตรียมจัดส่ง', value: webOrders.filter(o => o.status === 'เตรียมจัดส่ง').length },
    { label: 'จัดส่งแล้ว',status: 'จัดส่งแล้ว',   value: webOrders.filter(o => o.status === 'จัดส่งแล้ว').length },
    { label: 'สำเร็จ',    status: 'จัดส่งสำเร็จ', value: webOrders.filter(o => o.status === 'จัดส่งสำเร็จ').length },
  ]

  // ---- ใบเสร็จรับเงิน ----
  const parseSku = (sku: string) =>
    (sku || '').split(/[,\n]+/).map(s => s.trim()).filter(Boolean).map(part => {
      const m = part.match(/(?:x|X|×|\*)\s*(\d+)\s*$/)
      const qty  = m ? parseInt(m[1]) : 1
      const name = m ? part.slice(0, m.index).trim() : part
      return { name: name || part, qty, unit_price: '' }
    })
  const postReceipt = async (orderId: string, body: any) => {
    const res = await fetch(`${API}/admin/receipt/${encodeURIComponent(orderId)}`, {
      method: 'POST', headers: adminHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body),
    })
    if (onAdminUnauthorized(res)) return null
    if (!res.ok) { alert(`ออกใบเสร็จไม่สำเร็จ: ${await res.text()}`); return null }
    return res.json()
  }
  const openReceipt = async (o: Order) => {
    if (o.channel === 'web' && o.total) {
      const r = await postReceipt(o.order_id, {})           // เว็บ: auto จาก DB
      if (r) { setCopied(false); setReceiptResult(r); window.open(`${API}${r.pdf_url}`, '_blank') }
    } else {
      setReceiptOrder(o)                                     // Shopee: เปิดฟอร์มพิมพ์ยอด
      setReceiptTotal(o.total ? String(o.total) : '')
      setReceiptItems(parseSku(o.sku))
    }
  }
  const submitReceipt = async () => {
    if (!receiptOrder) return
    const total = parseFloat(receiptTotal)
    if (!total || total <= 0) { alert('กรุณาระบุยอดเงิน'); return }
    setReceiptBusy(true)
    try {
      const items = receiptItems.filter(i => i.name.trim()).map(i => ({
        name: i.name.trim(), qty: Number(i.qty) || 1,
        unit_price: i.unit_price !== '' ? parseFloat(i.unit_price) : null,
      }))
      const r = await postReceipt(receiptOrder.order_id, { total, items: items.length ? items : null })
      if (r) { setCopied(false); setReceiptResult(r); setReceiptOrder(null); window.open(`${API}${r.pdf_url}`, '_blank') }
    } finally { setReceiptBusy(false) }
  }

  const PhotoPicker = () => (
    <div className="rounded-xl border-2 p-3 space-y-2" style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }}>
      <p className="text-xs font-mono" style={{ color: '#8C7B6E' }}>📷 แนบรูปหลักฐานการส่ง (ส่งเอง) — จะแนบไปกับ LINE ลูกค้า</p>
      {deliveryPreview || deliveryUrl ? (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={deliveryPreview || deliveryUrl} alt="รูปการส่ง"
            className="w-16 h-16 rounded-lg object-cover border-2" style={{ borderColor: '#E0D9CE' }} />
          <button onClick={resetDeliveryPhoto}
            className="text-xs font-mono px-3 py-1.5 rounded-lg border-2"
            style={{ borderColor: '#D8D0C5', color: '#B4462F', background: '#fff' }}>✕ ลบรูป</button>
          {photoBusy && <span className="text-xs font-mono" style={{ color: '#8C7B6E' }}>กำลังอัปโหลด…</span>}
        </div>
      ) : (
        <label className="block text-xs font-mono px-3 py-2 rounded-lg border-2 cursor-pointer text-center"
          style={{ borderColor: '#D8D0C5', color: '#8C7B6E', background: '#fff' }}>
          📎 เลือกรูปการส่ง…
          <input type="file" accept="image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) { setDeliveryFile(f); setDeliveryUrl(''); setDeliveryPreview(URL.createObjectURL(f)) } }} />
        </label>
      )}
    </div>
  )

  if (!ready) return null
  const trackings = trkList(selected)
  const ship = trackings[0] || (selected ? shipping[selected.order_id] : null)

  return (
    <main className="min-h-screen pb-20" style={{ background: '#EDE8DF' }}>
      <AdminNav />
      <div className="max-w-2xl mx-auto px-4 pt-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-black text-xl uppercase" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>Orders</h1>
          <div className="flex items-center gap-2">
            {loading && <div className="w-4 h-4 border-2 rounded-full animate-spin" style={{ borderColor: '#D64B2A', borderTopColor: 'transparent' }} />}
            <button onClick={openCreate} className="text-xs px-3 py-1.5 rounded-xl font-black uppercase"
              style={{ background: '#1A6B3C', color: '#EDE8DF' }}>➕ สั่งเอง</button>
            <button onClick={fetchOrders} className="text-xs px-3 py-1.5 rounded-xl border-2 font-mono"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>↺ {updated}</button>
          </div>
        </div>

        {/* Main tabs */}
        <div className="flex gap-2 mb-4">
          {([['web', `🌐 เว็บ (${webOrders.length})`], ['shopee', `🟠 Shopee (${shopeeOrders.length})`]] as const).map(([t, label]) => (
            <button key={t} onClick={() => { setTab(t); setStatusFilter('ทั้งหมด') }}
              className="px-4 py-2 rounded-xl border-2 text-sm font-mono transition-all"
              style={tab === t ? { background: '#D64B2A', borderColor: '#D64B2A', color: '#EDE8DF' }
                              : { background: 'transparent', borderColor: '#D8D0C5', color: '#8C7B6E' }}>
              {label}
            </button>
          ))}
        </div>

        {/* Web stats */}
        {tab === 'web' && (
          <div className="grid grid-cols-5 gap-2 mb-4">
            {webStats.map(({ label, status, value }) => (
              <div key={label} className="rounded-2xl p-3 text-center border-2 cursor-pointer transition-all"
                onClick={() => setStatusFilter(prev => prev === status ? 'ทั้งหมด' : status)}
                style={{ background: statusFilter === status ? '#D64B2A10' : '#F5F1EB', borderColor: statusFilter === status ? '#D64B2A' : '#E0D9CE' }}>
                <p className="text-lg font-black" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>{value}</p>
                <p className="text-xs font-mono leading-tight" style={{ color: '#8C7B6E' }}>{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* ปุ่ม sync สถานะ (web) */}
        {tab === 'web' && (
          <div className="mb-4">
            <button onClick={syncStatus} disabled={acting}
              className="text-xs font-mono px-3 py-2 rounded-xl border-2 transition-all active:scale-95 disabled:opacity-50"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E', background: '#F5F1EB' }}>
              🔄 Sync สถานะจากพัสดุ
            </button>
          </div>
        )}

        {/* Shopee carrier filter */}
        {tab === 'shopee' && (
          <div className="flex gap-2 mb-4 flex-wrap">
            {([
              ['all',   `ทั้งหมด (${shopeeOrders.length})`],
              ['flash', `⚡ Flash (${flashCount})`],
              ['post',  `📮 ThaiPost (${postCount})`],
              ['kex',   `📦 KEX (${kexCount})`],
              ['self',  `🚚 ส่งเอง (${selfCount})`],
            ] as const).map(([t, label]) => (
              <button key={t} onClick={() => { setCarrierFilter(t); setPage(1) }}
                className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono transition-all"
                style={carrierFilter === t
                  ? { background: '#3D1F0F', borderColor: '#3D1F0F', color: '#EDE8DF' }
                  : { background: 'transparent', borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="flex gap-2 mb-3">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="ค้นหา ชื่อ / Order / เบอร์ / SKU"
            className="flex-1 px-3 py-2 rounded-xl border-2 text-xs focus:outline-none"
            style={{ background: '#F5F1EB', borderColor: '#D8D0C5', color: '#3D1F0F' }} />
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border-2 text-xs font-mono"
            style={{ background: '#F5F1EB', borderColor: '#D8D0C5', color: '#3D1F0F' }}>
            {statusOptions.map(s => <option key={s}>{s}</option>)}
          </select>
          <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
            className="px-3 py-2 rounded-xl border-2 text-xs font-mono"
            style={{ background: '#F5F1EB', borderColor: '#D8D0C5', color: '#3D1F0F' }}>
            <option value="created_at">ล่าสุด</option>
            <option value="order_date">วันที่สั่ง</option>
          </select>
        </div>

        <div className="flex items-center justify-between mb-3 gap-2">
          <p className="text-xs font-mono" style={{ color: '#C5BAB0' }}>
            แสดง {paginated.length} จาก {filtered.length} รายการ · หน้า {page}/{totalPages}
          </p>
          {(() => {
            const webIds = filtered.filter(o => o.channel === 'web').map(o => o.order_id)
            if (!webIds.length) return null
            const allOn = webIds.every(id => printSel.has(id))
            return (
              <button onClick={() => setPrintSel(prev => {
                const n = new Set(prev)
                if (allOn) webIds.forEach(id => n.delete(id))
                else webIds.forEach(id => n.add(id))
                return n
              })}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border-2 flex-shrink-0 transition-all"
                style={allOn
                  ? { background: '#3D1F0F', borderColor: '#3D1F0F', color: '#EDE8DF' }
                  : { background: 'transparent', borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                {allOn ? '☑' : '☐'} เลือกทั้งหมด ({webIds.length})
              </button>
            )
          })()}
        </div>

        {/* แถบพิมพ์ใบแปะหน้าหลายออเดอร์ */}
        {printSel.size > 0 && (
          <div className="flex items-center gap-2 mb-3 px-3 py-2 rounded-xl border-2 flex-wrap"
            style={{ background: '#F5E6C0', borderColor: '#D4890A55' }}>
            <span className="text-xs font-mono font-bold" style={{ color: '#854F0B' }}>เลือกพิมพ์ {printSel.size} ออเดอร์</span>
            <button onClick={printSelected}
              className="px-3 py-1.5 rounded-lg text-xs font-black uppercase" style={{ background: '#D64B2A', color: '#fff' }}>
              🖨️ พิมพ์ใบแปะหน้า
            </button>
            <button onClick={() => setPrintSel(new Set())}
              className="px-3 py-1.5 rounded-lg text-xs font-mono border-2" style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>
              ล้าง
            </button>
          </div>
        )}

        {/* Order list */}
        <div className="space-y-2 mb-4">
          {paginated.length === 0 && !loading && (
            <p className="text-center py-8 text-sm font-mono" style={{ color: '#C5BAB0' }}>ไม่มีรายการ</p>
          )}
          {paginated.map(o => {
            const s = shipping[o.order_id]
            const picked = printSel.has(o.order_id)
            return (
              <div key={o.order_id} className="flex items-stretch gap-2">
               {o.channel === 'web' && (
                 <button onClick={() => togglePrint(o.order_id)} title="เลือกพิมพ์ใบแปะหน้า"
                   className="flex-shrink-0 w-9 rounded-2xl border-2 flex items-center justify-center text-sm font-black transition-all"
                   style={{ borderColor: picked ? '#3D1F0F' : '#E0D9CE', background: picked ? '#3D1F0F' : '#F5F1EB', color: picked ? '#EDE8DF' : '#C5BAB0' }}>
                   {picked ? '✓' : '☐'}
                 </button>
               )}
               <button
                onClick={() => { setSelected(o); setShipForm({ tracking: '', carrier: 'POST SABUY', cost: '', weight: '' }); setAddMore(false); resetDeliveryPhoto() }}
                className="flex-1 min-w-0 text-left rounded-2xl border-2 px-4 py-3 transition-all hover:shadow-sm active:scale-[0.99]"
                style={{
                  background: o.slip_url && o.status === 'รอชำระเงิน' ? '#FFF5F3' : '#F5F1EB',
                  borderColor: o.slip_url && o.status === 'รอชำระเงิน' ? '#D64B2A' : '#E0D9CE',
                }}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <p className="font-black text-sm" style={{ color: '#3D1F0F' }}>{o.customer}</p>
                      <Badge status={o.status} />
                      {(s?.carrier || s?.tracking) && (() => {
                        const chip = CARRIER_CHIP[getCarrier(o)]
                        return (
                          <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                            style={{ background: chip.bg, color: chip.fg }}>{chip.label}</span>
                        )
                      })()}
                      {o.slip_url && o.status === 'รอชำระเงิน' && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                          style={{ background: '#D64B2A', color: '#EDE8DF' }}>💳 มีสลิป!</span>
                      )}
                      {o.gift_items && o.gift_items.length > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-mono"
                          style={{ background: '#1A6B3C', color: '#EDE8DF' }}>🎁 GWP</span>
                      )}
                    </div>
                    <p className="text-xs font-mono truncate" style={{ color: '#8C7B6E' }}>{o.sku}</p>
                    {o.gift_items && o.gift_items.length > 0 && (
                      <p className="text-xs font-bold mt-0.5" style={{ color: '#1A6B3C' }}>
                        🎁 แถม: {o.gift_items.map(g => `${g.name || g.sku} × ${g.qty || 1}`).join(', ')}
                      </p>
                    )}
                    <p className="text-xs font-mono mt-0.5" style={{ color: '#C5BAB0' }}>
                      {o.order_id} · {o.order_date}
                      {s?.tracking && ` · ${s.tracking}`}
                      {s?.carrier && ` (${s.carrier})`}
                      {trkList(o).length > 1 && (
                        <span className="ml-1 px-1.5 py-0.5 rounded-full" style={{ background: '#E4DBF5', color: '#5B3A9B' }}>
                          +{trkList(o).length - 1} แทรก
                        </span>
                      )}
                    </p>
                  </div>
                  {o.total ? (
                    <p className="font-black text-sm flex-shrink-0" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
                      ฿{Number(o.total).toLocaleString()}
                    </p>
                  ) : null}
                </div>
               </button>
              </div>
            )
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button onClick={() => setPage(1)} disabled={page === 1}
              className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono disabled:opacity-30"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>«</button>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono disabled:opacity-30"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>‹</button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4))
              const p = start + i
              return p <= totalPages ? (
                <button key={p} onClick={() => setPage(p)}
                  className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono"
                  style={page === p ? { background: '#D64B2A', borderColor: '#D64B2A', color: '#EDE8DF' }
                                    : { borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                  {p}
                </button>
              ) : null
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono disabled:opacity-30"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>›</button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages}
              className="px-3 py-1.5 rounded-xl border-2 text-xs font-mono disabled:opacity-30"
              style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>»</button>
          </div>
        )}
      </div>

      {/* Send-message modal — ส่งข้อความ custom หาลูกค้า */}
      {msgOpen && selected && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setMsgOpen(false)}>
          <div className="w-full max-w-lg rounded-t-3xl overflow-y-auto" style={{ background: '#EDE8DF', maxHeight: '90vh' }}
            onClick={e => e.stopPropagation()}>
            <div className="px-5 py-4 border-b-2 flex items-center justify-between sticky top-0 z-10"
              style={{ background: '#EDE8DF', borderColor: '#E0D9CE' }}>
              <p className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>💬 ส่งข้อความหา {selected.customer}</p>
              <button onClick={() => setMsgOpen(false)} style={{ color: '#8C7B6E', fontSize: 22 }}>✕</button>
            </div>
            <div className="px-5 py-4 space-y-3">
              {/* ช่องทาง */}
              <div className="flex gap-2">
                {([['auto', 'อัตโนมัติ'], ['line', 'LINE (ฟรี)'], ['sms', 'SMS']] as const).map(([v, label]) => (
                  <button key={v} onClick={() => setMsgChannel(v)}
                    className="flex-1 py-2 rounded-xl border-2 text-xs font-mono"
                    style={msgChannel === v
                      ? { background: '#1A6B3C', borderColor: '#1A6B3C', color: '#EDE8DF' }
                      : { background: '#F5F1EB', borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                    {label}
                  </button>
                ))}
              </div>
              <p className="text-xs font-mono" style={{ color: '#C5BAB0' }}>
                อัตโนมัติ = ส่ง LINE ก่อน ถ้าลูกค้าไม่มี LINE ค่อยส่ง SMS · เบอร์: {selected.phone || '-'}
              </p>

              {/* เทมเพลตด่วน */}
              <button onClick={() => setMsgText(FLOOD_MSG)}
                className="text-xs font-mono px-3 py-1.5 rounded-lg border-2"
                style={{ borderColor: '#2E75B6', color: '#2E75B6', background: '#F0F6FC' }}>
                🌊 ใส่ข้อความ "แจ้งชะลอส่ง–น้ำท่วม"
              </button>

              <textarea value={msgText} onChange={e => setMsgText(e.target.value)}
                placeholder="พิมพ์ข้อความถึงลูกค้า…" rows={6}
                className="w-full px-3 py-2.5 rounded-xl border-2 text-sm"
                style={{ borderColor: '#D8D0C5', background: '#F5F1EB', color: '#3D1F0F' }} />
              <p className="text-xs font-mono text-right" style={{ color: msgText.length > 300 && msgChannel === 'sms' ? '#D64B2A' : '#C5BAB0' }}>
                {msgText.length} ตัวอักษร{msgChannel === 'sms' ? ` · SMS ~${Math.max(1, Math.ceil(msgText.length / 70))} เครดิต` : ''}
              </p>

              <button onClick={sendMsg} disabled={msgBusy}
                className="w-full py-3 rounded-2xl font-black uppercase text-sm disabled:opacity-50"
                style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                {msgBusy ? 'กำลังส่ง…' : '📤 ส่งข้อความ'}
              </button>
              <div className="h-2" />
            </div>
          </div>
        </div>
      )}

      {/* Create-order modal — สร้างออเดอร์เอง (ลูกค้าสั่งตรงทางไลน์) */}
      {createOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setCreateOpen(false)}>
          <div className="w-full max-w-lg rounded-t-3xl overflow-y-auto" style={{ background: '#EDE8DF', maxHeight: '92vh' }}
            onClick={e => e.stopPropagation()}>
            <div className="px-5 py-4 border-b-2 flex items-center justify-between sticky top-0 z-10"
              style={{ background: '#EDE8DF', borderColor: '#E0D9CE' }}>
              <p className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>➕ สร้างออเดอร์เอง (สั่งทางไลน์)</p>
              <button onClick={() => setCreateOpen(false)} style={{ color: '#8C7B6E', fontSize: 22 }}>✕</button>
            </div>
            <div className="px-5 py-4 space-y-3">
              {/* ชื่อ + เบอร์ + ที่อยู่ (autocomplete ตำบล/อำเภอ/จังหวัด/ไปรษณีย์)
                  พิมพ์เบอร์ครบ 10 หลัก → ดึงข้อมูลลูกค้าเก่ามาเติมให้อัตโนมัติ */}
              <AddressForm key={cAddrKey} hideButton initial={cAddr} onChange={setCAddr} onSave={() => {}} />
              {lookupMsg && (
                <p className="text-xs font-mono" style={{ color: lookupMsg.startsWith('✓') ? '#1A6B3C' : '#8C7B6E' }}>
                  {lookupMsg}
                </p>
              )}

              <div className="rounded-xl border-2 p-3 space-y-2" style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }}>
                <p className="text-xs font-mono" style={{ color: '#8C7B6E' }}>สินค้า</p>
                <select value="" onChange={e => { if (e.target.value) addCItem(e.target.value) }}
                  className="w-full px-3 py-2 rounded-lg border-2 text-sm" style={{ borderColor: '#D8D0C5', background: '#fff' }}>
                  <option value="">+ เลือกสินค้า…</option>
                  {prodList.map(p => (
                    <option key={p.sku} value={p.sku}>{p.name || p.sku} (฿{Number(p.price_discounted || p.price || 0)})</option>
                  ))}
                </select>
                {cItems.map(it => (
                  <div key={it.sku} className="flex items-center gap-2 text-sm">
                    <span className="flex-1 truncate">{it.name}</span>
                    <button onClick={() => setCItems(a => a.map(x => x.sku === it.sku ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} className="px-2 rounded border-2" style={{ borderColor: '#D8D0C5' }}>−</button>
                    <span className="w-6 text-center font-bold">{it.qty}</span>
                    <button onClick={() => setCItems(a => a.map(x => x.sku === it.sku ? { ...x, qty: x.qty + 1 } : x))} className="px-2 rounded border-2" style={{ borderColor: '#D8D0C5' }}>+</button>
                    <button onClick={() => setCItems(a => a.filter(x => x.sku !== it.sku))} style={{ color: '#B4462F' }}>✕</button>
                  </div>
                ))}
                {cItems.length > 0 && <p className="text-xs font-mono" style={{ color: '#8C7B6E' }}>รวม {cQty} ชิ้น · ราคาปกติ ฿{cSug.toLocaleString()}</p>}
              </div>

              <div className="flex gap-2">
                <input value={cForm.total} onChange={e => setCForm(s => ({ ...s, total: e.target.value.replace(/[^\d.]/g, '') }))}
                  placeholder={`ยอดที่ลูกค้าจ่าย ฿ (ปกติ ${cSug})`} inputMode="decimal"
                  className="flex-1 px-3 py-2.5 rounded-xl border-2 text-sm font-bold" style={{ borderColor: '#2E75B6', background: '#F5F1EB' }} />
                <select value={cForm.status} onChange={e => setCForm(s => ({ ...s, status: e.target.value }))}
                  className="px-3 py-2.5 rounded-xl border-2 text-sm font-mono" style={{ borderColor: '#D8D0C5', background: '#F5F1EB' }}>
                  <option value="ชำระแล้ว">ชำระแล้ว</option>
                  <option value="รอชำระเงิน">รอชำระเงิน</option>
                  <option value="เตรียมจัดส่ง">เตรียมจัดส่ง</option>
                </select>
              </div>

              <div className="rounded-xl border-2 p-3 space-y-2" style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }}>
                <p className="text-xs font-mono" style={{ color: '#8C7B6E' }}>เลขแทรก (ถ้ามีใส่เลย — เว้นว่างได้)</p>
                <select value={cForm.carrier} onChange={e => setCForm(s => ({ ...s, carrier: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg border-2 text-sm font-mono" style={{ borderColor: '#D8D0C5', background: '#fff' }}>
                  <option value="POST SABUY">POST SABUY</option>
                  <option value="KEX">KEX Express</option>
                  <option value="FLASH">Flash Express</option>
                  <option value="J&T">J&T Express</option>
                  <option value="ส่งเอง">🚚 ส่งเอง</option>
                </select>
                <div className="flex gap-2">
                  <input value={cForm.tracking} onChange={e => setCForm(s => ({ ...s, tracking: e.target.value }))}
                    placeholder="เลข Tracking" className="flex-1 px-3 py-2 rounded-lg border-2 text-sm font-mono uppercase" style={{ borderColor: '#D8D0C5', background: '#fff' }} />
                  <input value={cForm.shipping_cost} onChange={e => setCForm(s => ({ ...s, shipping_cost: e.target.value.replace(/[^\d.]/g, '') }))}
                    placeholder="ค่าส่ง ฿" inputMode="decimal" className="w-24 px-3 py-2 rounded-lg border-2 text-sm font-mono" style={{ borderColor: '#D8D0C5', background: '#fff' }} />
                </div>
              </div>

              <textarea value={cForm.note} onChange={e => setCForm(s => ({ ...s, note: e.target.value }))}
                placeholder="หมายเหตุ (เช่น สั่งทางไลน์ โอนแล้ว)" rows={2} className="w-full px-3 py-2.5 rounded-xl border-2 text-sm"
                style={{ borderColor: '#D8D0C5', background: '#F5F1EB' }} />

              <button onClick={submitCreate} disabled={createBusy}
                className="w-full py-3 rounded-2xl font-black uppercase text-sm disabled:opacity-50"
                style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                {createBusy ? 'กำลังสร้าง…' : '✓ สร้างออเดอร์'}
              </button>
              <div className="h-2" />
            </div>
          </div>
        </div>
      )}

      {/* Receipt result — ลิงก์ให้ลูกค้า */}
      {receiptResult && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-5" style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setReceiptResult(null)}>
          <div className="w-full max-w-md rounded-3xl p-5 space-y-4" style={{ background: '#EDE8DF' }}
            onClick={e => e.stopPropagation()}>
            <p className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: '#1A6B3C' }}>
              ✅ ออกใบเสร็จแล้ว
            </p>
            <p className="text-xs" style={{ color: '#8C7B6E' }}>
              ส่งลิงก์นี้ให้ลูกค้า — เปิดแล้วจะเจอหน้า VeLA พร้อมปุ่มโหลดใบเสร็จ และปุ่มชวนสั่งกาแฟที่เว็บเรา
            </p>
            <div className="flex gap-2">
              <input readOnly value={receiptResult.receipt_url}
                onFocus={e => e.currentTarget.select()}
                className="flex-1 px-3 py-2 rounded-xl border-2 text-xs font-mono"
                style={{ borderColor: '#E0D9CE', background: '#F5F1EB', color: '#3D1F0F' }} />
              <button onClick={() => { navigator.clipboard?.writeText(receiptResult.receipt_url); setCopied(true) }}
                className="px-3 py-2 rounded-xl border-2 text-xs font-mono font-bold flex-shrink-0"
                style={{ borderColor: '#2E75B6', color: '#2E75B6', background: '#F0F6FC' }}>
                {copied ? '✓ คัดลอกแล้ว' : 'คัดลอก'}
              </button>
            </div>
            <div className="flex gap-2">
              <button onClick={() => window.open(`${API}${receiptResult.pdf_url}`, '_blank')}
                className="flex-1 py-2.5 rounded-2xl font-black text-sm border-2"
                style={{ fontFamily: 'var(--font-display)', borderColor: '#2E75B6', color: '#fff', background: '#2E75B6' }}>
                เปิด PDF
              </button>
              <button onClick={() => setReceiptResult(null)}
                className="px-5 py-2.5 rounded-2xl font-black text-sm border-2"
                style={{ fontFamily: 'var(--font-display)', borderColor: '#D8D0C5', color: '#8C7B6E', background: '#F5F1EB' }}>
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Receipt form modal (Shopee / พิมพ์ยอดเอง) */}
      {receiptOrder && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setReceiptOrder(null)}>
          <div className="w-full max-w-lg rounded-t-3xl overflow-y-auto" style={{ background: '#EDE8DF', maxHeight: '92vh' }}
            onClick={e => e.stopPropagation()}>
            <div className="px-5 py-4 border-b-2 flex items-center justify-between sticky top-0 z-10"
              style={{ background: '#EDE8DF', borderColor: '#E0D9CE' }}>
              <p className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>
                🧾 ออกใบเสร็จ · {receiptOrder.order_id}
              </p>
              <button onClick={() => setReceiptOrder(null)} style={{ color: '#8C7B6E', fontSize: 22 }}>✕</button>
            </div>
            <div className="px-5 py-4 space-y-4">
              <p className="text-xs" style={{ color: '#8C7B6E' }}>
                ออเดอร์นี้ไม่มียอดในระบบ — พิมพ์ยอดที่ลูกค้าจ่ายจริง (ใส่ราคา/หน่วยด้วยก็ได้ ถ้าอยากให้ใบเสร็จแยกราคารายชิ้น ถ้าไม่ใส่จะโชว์แค่รายการ+จำนวน)
              </p>
              <div className="space-y-2">
                {receiptItems.map((it, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input value={it.name} onChange={e => setReceiptItems(a => a.map((x, i) => i === idx ? { ...x, name: e.target.value } : x))}
                      placeholder="ชื่อสินค้า" className="flex-1 px-3 py-2 rounded-xl border-2 text-xs"
                      style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }} />
                    <input value={it.qty} onChange={e => setReceiptItems(a => a.map((x, i) => i === idx ? { ...x, qty: Number(e.target.value) || 1 } : x))}
                      type="number" min={1} className="w-14 px-2 py-2 rounded-xl border-2 text-xs text-center"
                      style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }} />
                    <input value={it.unit_price} onChange={e => setReceiptItems(a => a.map((x, i) => i === idx ? { ...x, unit_price: e.target.value } : x))}
                      placeholder="฿/หน่วย" type="number" className="w-20 px-2 py-2 rounded-xl border-2 text-xs text-right"
                      style={{ borderColor: '#E0D9CE', background: '#F5F1EB' }} />
                    <button onClick={() => setReceiptItems(a => a.filter((_, i) => i !== idx))} style={{ color: '#B4462F', fontSize: 18 }}>✕</button>
                  </div>
                ))}
                <button onClick={() => setReceiptItems(a => [...a, { name: '', qty: 1, unit_price: '' }])}
                  className="text-xs px-3 py-1.5 rounded-xl border-2 font-mono" style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                  + เพิ่มรายการ
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono flex-shrink-0" style={{ color: '#8C7B6E' }}>ยอดสุทธิ (บาท)</span>
                <input value={receiptTotal} onChange={e => setReceiptTotal(e.target.value)} type="number"
                  placeholder="0.00" className="flex-1 px-3 py-2 rounded-xl border-2 text-sm font-bold text-right"
                  style={{ borderColor: '#2E75B6', background: '#F5F1EB' }} />
              </div>
              <button onClick={submitReceipt} disabled={receiptBusy}
                className="w-full py-2.5 rounded-2xl font-black uppercase text-sm border-2 disabled:opacity-50"
                style={{ fontFamily: 'var(--font-display)', borderColor: '#2E75B6', color: '#fff', background: '#2E75B6' }}>
                {receiptBusy ? 'กำลังสร้าง…' : '🧾 สร้างใบเสร็จ PDF'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" style={{ background: 'rgba(0,0,0,0.4)' }}
          onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg rounded-t-3xl overflow-y-auto" style={{ background: '#EDE8DF', maxHeight: '90vh' }}
            onClick={e => e.stopPropagation()}>

            <div className="px-5 py-4 border-b-2 flex items-center justify-between sticky top-0 z-10"
              style={{ background: '#EDE8DF', borderColor: '#E0D9CE' }}>
              <div>
                <p className="font-black text-sm uppercase" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>
                  {selected.order_id}
                </p>
                <Badge status={selected.status} />
              </div>
              <button onClick={() => setSelected(null)} style={{ color: '#8C7B6E', fontSize: 22 }}>✕</button>
            </div>

            <div className="px-5 py-4 space-y-4">

              {/* Order info */}
              <div className="rounded-2xl border-2 divide-y-2" style={{ background: '#F5F1EB', borderColor: '#E0D9CE' }}>
                {[
                  { label: 'ลูกค้า',  value: selected.customer },
                  { label: 'เบอร์',   value: (!selected.phone || selected.phone.trim() === '-') ? 'ซ่อนโดย Shopee (Flash)' : selected.phone },
                  { label: 'ที่อยู่', value: [selected.full_address, selected.province, selected.zip].filter(Boolean).join(' ') },
                  { label: 'สินค้า',  value: selected.sku },
                  { label: 'วันที่',  value: selected.order_date },
                  ...(selected.preferred_carrier ? [{ label: 'ขนส่งที่ลูกค้าเลือก', value: selected.preferred_carrier === 'kex' ? 'KEX Express' : 'ไปรษณีย์ไทย EMS' }] : []),
                  ...(selected.note ? [{ label: 'หมายเหตุ', value: selected.note }] : []),
                  ...trackings.map((t, i) => ({
                    label: trackings.length > 1 ? `Tracking ${i + 1}/${trackings.length}` : 'Tracking',
                    value: `${t.carrier || ''} · ${t.tracking}`,
                  })),
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-3 px-4 py-2.5">
                    <p className="text-xs font-mono flex-shrink-0" style={{ color: '#C5BAB0' }}>{label}</p>
                    <p className="text-xs text-right" style={{ color: '#3D1F0F' }}>{value}</p>
                  </div>
                ))}
                {selected.total ? (
                  <div className="flex justify-between px-4 py-2.5">
                    <p className="text-xs font-mono" style={{ color: '#C5BAB0' }}>ยอด</p>
                    <p className="font-black text-sm" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
                      ฿{Number(selected.total).toLocaleString()}
                    </p>
                  </div>
                ) : null}
              </div>

              {/* พิมพ์ใบแปะหน้า/ใบแพ็ค (เฉพาะออเดอร์เว็บ) */}
              {selected.channel === 'web' && (
                <button onClick={() => window.open(`/admin/labels/print?ids=${selected.order_id}`, '_blank')}
                  className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 border-2"
                  style={{ fontFamily: 'var(--font-display)', borderColor: '#3D1F0F', color: '#3D1F0F', background: '#F5F1EB' }}>
                  🖨️ พิมพ์ใบแปะหน้า (มีรายการแพ็ค)
                </button>
              )}

              {/* ออกใบเสร็จรับเงิน — เว็บออโต้, Shopee เปิดฟอร์มพิมพ์ยอด */}
              <button onClick={() => openReceipt(selected)}
                className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 border-2"
                style={{ fontFamily: 'var(--font-display)', borderColor: '#2E75B6', color: '#2E75B6', background: '#F5F1EB' }}>
                🧾 ออกใบเสร็จรับเงิน
              </button>

              {/* ส่งข้อความหาลูกค้า (แจ้งชะลอส่ง/น้ำท่วม ฯลฯ) */}
              <button onClick={() => { setMsgText(''); setMsgChannel('auto'); setMsgOpen(true) }}
                className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 border-2"
                style={{ fontFamily: 'var(--font-display)', borderColor: '#1A6B3C', color: '#1A6B3C', background: '#F5F1EB' }}>
                💬 ส่งข้อความหาลูกค้า
              </button>

              {/* Slip */}
              {selected.slip_url ? (
                <div>
                  <p className="text-xs font-mono mb-2" style={{ color: '#C5BAB0' }}>สลิปการโอน</p>
                  <a href={selected.slip_url} target="_blank" rel="noopener noreferrer">
                    <img src={selected.slip_url} alt="slip" className="w-full rounded-2xl border-2 object-contain"
                      style={{ borderColor: '#E0D9CE', maxHeight: 280 }} />
                  </a>
                </div>
              ) : selected.status === 'รอชำระเงิน' ? (
                <p className="text-xs font-mono text-center" style={{ color: '#C5BAB0' }}>⏳ ยังไม่มีสลิปจากลูกค้า</p>
              ) : null}

              {/* Action: ยืนยันชำระ + ส่ง SMS แจ้งชำระเงิน */}
              {selected.channel === 'web' && selected.status === 'รอชำระเงิน' && (
                <div className="space-y-2">
                  <button onClick={() => confirmPayment(selected)} disabled={acting}
                    className="w-full py-3 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40"
                    style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                    {acting ? 'กำลังยืนยัน...' : '✓ ยืนยันการชำระเงิน'}
                  </button>
                  <button onClick={() => sendPaymentSms(selected)} disabled={acting}
                    className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40 border-2"
                    style={{ fontFamily: 'var(--font-display)', borderColor: '#1A5C8F', color: '#1A5C8F', background: '#F5F1EB' }}>
                    📩 ส่ง SMS แจ้งชำระเงิน
                  </button>
                </div>
              )}

              {/* มีเลขพัสดุแล้ว → แสดงทุกแทรก + ปุ่มแก้ (เดี่ยว) + เพิ่มเลขพัสดุอีก (หลายแทรก/ออเดอร์) */}
              {trackings.length > 0 && (
                <div className="rounded-2xl border-2 p-4 space-y-2" style={{ background: '#EDE8DF', borderColor: '#E0D9CE' }}>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-mono uppercase tracking-wider" style={{ color: '#C5BAB0' }}>
                      เลขพัสดุ{trackings.length > 1 ? ` (${trackings.length} กล่อง)` : ''}
                    </p>
                    <button onClick={() => setAddMore(v => !v)}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg border-2"
                      style={{ borderColor: '#5B3A9B', color: '#5B3A9B', background: '#F1EBFA' }}>
                      {addMore ? '− ปิด' : '+ เพิ่มเลขพัสดุอีก'}
                    </button>
                  </div>
                  {trackings.map((t, i) => (
                    <div key={`${t.tracking}-${i}`} className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        {trackings.length > 1 && <span className="text-xs font-mono mr-1" style={{ color: '#5B3A9B' }}>#{i + 1}</span>}
                        <span className="text-sm font-mono" style={{ color: '#3D1F0F' }}>{t.tracking}{t.carrier ? ` (${t.carrier})` : ''}</span>
                      </div>
                      {trackings.length === 1 && (
                        <button onClick={() => fixTracking(selected.order_id, t.tracking)} disabled={acting}
                          className="flex-shrink-0 px-4 py-2 rounded-xl font-black text-xs uppercase transition-all active:scale-95 disabled:opacity-40"
                          style={{ fontFamily: 'var(--font-display)', background: '#B8860B', color: '#fff' }}>
                          ✏️ แก้เลขพัสดุ
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Action: เพิ่ม tracking (รวมกรณีเพิ่มเลขพัสดุอีกกล่องให้ออเดอร์เดิม) */}
              {(
                (selected.channel === 'web' && selected.status === 'ชำระแล้ว') ||
                (selected.channel !== 'web' && !ship?.tracking) ||
                addMore
              ) && (
                <div className="rounded-2xl border-2 p-4 space-y-3" style={{ background: '#EDE8DF', borderColor: addMore ? '#5B3A9B' : '#E0D9CE' }}>
                  <p className="text-xs font-mono uppercase tracking-wider" style={{ color: '#C5BAB0' }}>
                    {addMore && trackings.length > 0 ? 'เพิ่มเลขพัสดุอีกกล่อง' : 'เพิ่มการจัดส่ง'}
                  </p>
                  <select value={shipForm.carrier} onChange={e => setShipForm(s => ({ ...s, carrier: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-mono"
                    style={{ borderColor: '#D8D0C5', background: '#F5F1EB', color: '#3D1F0F' }}>
                    <option value="POST SABUY">POST SABUY</option>
                    <option value="KEX">KEX Express</option>
                    <option value="FLASH">Flash Express</option>
                    <option value="J&T">J&T Express</option>
                    <option value="SCG">SCG Express</option>
                    <option value="DHL">DHL</option>
                    <option value="ส่งเอง">🚚 ส่งเอง</option>
                  </select>
                  <input value={shipForm.tracking}
                    onChange={e => setShipForm(s => ({ ...s, tracking: e.target.value }))}
                    placeholder={shipForm.carrier === 'ส่งเอง' ? 'เลข Tracking (ถ้ามี)' : 'เลข Tracking'}
                    className="w-full px-3 py-2.5 rounded-xl border-2 text-sm font-mono uppercase"
                    style={{ borderColor: '#D8D0C5', background: '#F5F1EB', color: '#3D1F0F' }} />
                  <div className="flex gap-2">
                    <input value={shipForm.cost} inputMode="decimal"
                      onChange={e => setShipForm(s => ({ ...s, cost: e.target.value.replace(/[^\d.]/g, '') }))}
                      placeholder="ค่าส่งจริง ฿ (ต้นทุน)"
                      className="flex-1 px-3 py-2.5 rounded-xl border-2 text-sm font-mono"
                      style={{ borderColor: '#D8D0C5', background: '#F5F1EB', color: '#3D1F0F' }} />
                    <input value={shipForm.weight} inputMode="numeric"
                      onChange={e => setShipForm(s => ({ ...s, weight: e.target.value.replace(/\D/g, '') }))}
                      placeholder="น้ำหนัก (g)"
                      className="w-28 px-3 py-2.5 rounded-xl border-2 text-sm font-mono"
                      style={{ borderColor: '#D8D0C5', background: '#F5F1EB', color: '#3D1F0F' }} />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => addShipping(selected)} disabled={acting || (!shipForm.tracking.trim() && shipForm.carrier !== 'ส่งเอง')}
                      className="flex-1 py-2.5 rounded-xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40"
                      style={{ fontFamily: 'var(--font-display)', background: '#1A5C8F', color: '#EDE8DF' }}>
                      {acting ? 'กำลังบันทึก...' : '🚚 บันทึกการจัดส่ง'}
                    </button>
                    {selected.channel !== 'web' && !ship?.tracking && (
                      <button onClick={() => confirmDelivered(selected, sendSms)} disabled={acting}
                        className="flex-1 py-2.5 rounded-xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40"
                        style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                        {acting ? '...' : '✓ ส่งถึงแล้ว'}
                      </button>
                    )}
                  </div>
                  {selected.channel !== 'web' && !ship?.tracking && (
                    <>
                      {PhotoPicker()}
                      <label className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer"
                        style={{ background: '#F5F1EB' }}>
                        <input type="checkbox" checked={sendSms} onChange={e => setSendSms(e.target.checked)}
                          className="w-4 h-4" />
                        <span className="text-xs font-mono" style={{ color: '#3D1F0F' }}>ส่ง SMS/LINE แจ้งลูกค้าด้วย</span>
                      </label>
                    </>
                  )}
                </div>
              )}

              {/* Action: ยืนยันส่งสำเร็จ — แสดงตั้งแต่ เตรียมจัดส่ง (เผื่อส่งเอง/พัสดุค้าง admin กดยืนยันเองได้) */}
              {(selected.status === 'จัดส่งแล้ว' || selected.status === 'เตรียมจัดส่ง') && (
                <div className="space-y-2">
                  {ship?.tracking && (
                    <a href={
                      (ship.tracking || '').toUpperCase().startsWith('TH')
                        ? `https://www.flashexpress.com/tracking/?se=${ship.tracking}`
                        : (ship.tracking || '').toUpperCase().startsWith('SXF')
                        ? 'https://th.kex-express.com/th/track/'
                        : `https://velacoldbrew.com/track/${ship.tracking}`
                    } target="_blank" rel="noopener noreferrer"
                      className="block w-full py-2.5 rounded-xl text-sm font-mono text-center border-2"
                      style={{ borderColor: '#1A5C8F', color: '#1A5C8F', background: '#F5F1EB' }}>
                      🔍 ดูสถานะ {ship.tracking}
                    </a>
                  )}
                  {PhotoPicker()}
                  <label className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer"
                    style={{ background: '#F5F1EB' }}>
                    <input type="checkbox" checked={sendSms} onChange={e => setSendSms(e.target.checked)}
                      className="w-4 h-4" />
                    <span className="text-xs font-mono" style={{ color: '#3D1F0F' }}>ส่ง SMS/LINE แจ้งลูกค้าด้วย</span>
                  </label>
                  <button onClick={() => confirmDelivered(selected, sendSms)} disabled={acting}
                    className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40"
                    style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                    {acting ? 'กำลังยืนยัน...' : `✓ ยืนยันส่งถึงแล้ว${sendSms ? ' (แจ้งลูกค้า)' : ''}`}
                  </button>
                </div>
              )}

              {/* Action: ยืนยันส่งสำเร็จสำหรับ Shopee ที่ status ยังไม่ใช่ จัดส่งแล้ว แต่มี tracking แล้ว */}
              {selected.channel !== 'web' && selected.status !== 'จัดส่งแล้ว' && selected.status !== 'จัดส่งสำเร็จ' && ship?.tracking && (
                <div className="space-y-2">
                  {PhotoPicker()}
                  <label className="flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer"
                    style={{ background: '#F5F1EB' }}>
                    <input type="checkbox" checked={sendSms} onChange={e => setSendSms(e.target.checked)}
                      className="w-4 h-4" />
                    <span className="text-xs font-mono" style={{ color: '#3D1F0F' }}>ส่ง SMS/LINE แจ้งลูกค้าด้วย</span>
                  </label>
                  <button onClick={() => confirmDelivered(selected, sendSms)} disabled={acting}
                    className="w-full py-2.5 rounded-2xl font-black uppercase text-sm transition-all active:scale-95 disabled:opacity-40"
                    style={{ fontFamily: 'var(--font-display)', background: '#1A6B3C', color: '#EDE8DF' }}>
                    {acting ? 'กำลังยืนยัน...' : `✓ ยืนยันส่งถึงแล้ว${sendSms ? ' (แจ้งลูกค้า)' : ''}`}
                  </button>
                </div>
              )}

              {selected.paid_at && (
                <p className="text-xs font-mono text-center" style={{ color: '#1A6B3C' }}>
                  ✓ ยืนยันชำระเมื่อ {new Date(selected.paid_at).toLocaleString('th-TH')}
                </p>
              )}

              <div className="h-4" />
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
