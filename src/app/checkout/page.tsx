'use client'
import { useState, useEffect, useRef, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import VelaBunny from '@/components/VelaBunny'
import LineLoginButton from '@/components/LineLoginButton'
import { useAuth } from '@/context/AuthContext'
import AddressForm from '@/components/AddressForm'
import AddressList from '@/components/AddressList'
import { getUtm } from '@/lib/utm'
import { fbTrack } from '@/lib/fbpixel'
import { oaiqTrack, satang, toContents, getOppref, getObref } from '@/lib/oaiq'
import { FIRST_ORDER_CAP, bestDiscount, evalGwp, fetchActivePromotions, type Promotion } from '@/lib/promo'
import { authHeaders } from '@/lib/customerAuth'

const API    = process.env.NEXT_PUBLIC_API_URL    || 'https://vela-tracking.onrender.com'
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL  || ''
const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

type CartItem = { sku: string; qty: number; price: number; name: string; price_original?: number }

// โลโก้ขนส่ง (inline SVG — ไม่ต้องพึ่งไฟล์ภายนอก)
function ThaiPostLogo() {
  return (
    <svg width="46" height="30" viewBox="0 0 46 30" aria-label="ไปรษณีย์ไทย">
      <polygon points="3,4 43,11 21,17" fill="#1D2C5B" />
      <polygon points="43,11 21,17 27,27" fill="#EE3124" />
      <polygon points="21,17 27,27 12,20" fill="#A7ADB8" />
    </svg>
  )
}
function KexLogo() {
  return (
    <svg width="52" height="26" viewBox="0 0 64 32" aria-label="KEX">
      <rect x="1" y="1" width="62" height="30" rx="8" fill="#F58220" />
      <rect x="6" y="6" width="52" height="20" rx="5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      <text x="32" y="22" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800"
        fontFamily="Arial, sans-serif" letterSpacing="1">KEX</text>
    </svg>
  )
}

type CarrierId = 'thailand_post' | 'kex'
const CARRIERS: { id: CarrierId; name: string; sub: string; logo: React.ReactNode }[] = [
  { id: 'thailand_post', name: 'ไปรษณีย์ไทย EMS', sub: 'ส่งด่วน EMS ทั่วไทย', logo: <ThaiPostLogo /> },
  { id: 'kex',           name: 'KEX Express',      sub: 'Kerry Express',       logo: <KexLogo /> },
]

function CheckoutForm() {
  const searchParams = useSearchParams()
  const router       = useRouter()
  const campaign     = searchParams.get('campaign') || ''   // กิจกรรม เช่น 'velamove2027' — backend คุมราคา/โควตา

  const [cart,       setCart]       = useState<CartItem[]>([])
  const { user, updateProfile } = useAuth()
  const [form,       setForm]       = useState({ name: '', phone: '', address: '', subdistrict: '', district: '', province: '', zip: '', note: '' })
  const [addresses,  setAddresses]  = useState<any[]>([])
  const [selAddrId,  setSelAddrId]  = useState<number | undefined>()
  const [showNewAddr, setShowNewAddr] = useState(false)

  const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

  // โหลดที่อยู่ที่บันทึกไว้
  const fetchAddresses = async (phone: string) => {
    const res = await fetch(`${API}/addresses?phone=${encodeURIComponent(phone)}`, { headers: authHeaders() })
    const data = (res.ok ? (await res.json()).addresses : []) || []
    if (Array.isArray(data) && data.length > 0) {
      setAddresses(data)
      // เลือก default หรืออันแรก
      const def = data.find((a: any) => a.is_default) || data[0]
      setSelAddrId(def.id)
      setForm(prev => ({
        ...prev,
        name:        def.name        || prev.name,
        phone:       def.phone       || prev.phone,
        address:     def.full_address || prev.address,
        subdistrict: def.subdistrict || prev.subdistrict,
        district:    def.district    || prev.district,
        province:    def.province    || prev.province,
        zip:         def.zip         || prev.zip,
      }))
    } else {
      // ไม่มีในสมุดที่อยู่ → เติมจาก "ออเดอร์ล่าสุด" ของเบอร์นี้ (ลูกค้าเก่าจะได้ไม่ต้องพิมพ์ใหม่)
      prefillFromLastOrder(phone)
    }
  }

  // เติมที่อยู่จากออเดอร์ล่าสุด — เฉพาะช่องที่ยังว่าง (ไม่ทับที่ลูกค้าพิมพ์เอง)
  const prefillFromLastOrder = async (phone: string) => {
    try {
      const res = await fetch(`${API}/my/orders?phone=${encodeURIComponent(phone)}&limit=1`, { headers: authHeaders() })
      if (!res.ok) return
      const o = ((await res.json()).orders || [])[0]
      if (!o) return
      setForm(prev => ({
        ...prev,
        name:     prev.name     || o.customer     || '',
        phone:    prev.phone    || phone,
        address:  prev.address  || o.full_address || '',
        province: prev.province || o.province      || '',
        zip:      prev.zip      || (o.zip ? String(o.zip) : ''),
      }))
    } catch {}
  }

  // Auto-fill จาก LINE user (ดึงข้อมูลทั้งหมดจาก customers table)
  useEffect(() => {
    if (user) {
      setForm(prev => ({
        name:        prev.name        || user.name     || user.display_name || '',
        phone:       prev.phone       || user.phone    || '',
        address:     prev.address     || user.address  || '',
        subdistrict: prev.subdistrict || '',
        district:    prev.district    || '',
        province:    prev.province    || user.province || '',
        zip:         prev.zip         || user.zip      || '',
        note:        prev.note,
      }))
      // โหลดที่อยู่ที่บันทึกไว้
      const phone = user.phone || ''
      if (phone) fetchAddresses(phone)
    }
  }, [user?.line_user_id])
  const [loading,    setLoading]    = useState(false)
  const [submitted,  setSubmitted]  = useState(false)
  const [orderId,    setOrderId]    = useState('')
  const [paidTotal,  setPaidTotal]  = useState(0)
  const [errors,     setErrors]     = useState<Record<string, string>>({})

  useEffect(() => {
    try {
      const raw = searchParams.get('cart')
      if (raw) setCart(JSON.parse(decodeURIComponent(raw)))
    } catch {}
  }, [searchParams])

  // FB Pixel: InitiateCheckout — ยิงครั้งเดียวเมื่อเข้าหน้า checkout พร้อมสินค้าในตะกร้า
  const icFired = useRef(false)
  useEffect(() => {
    if (icFired.current || cart.length === 0) return
    icFired.current = true
    fbTrack('InitiateCheckout', {
      content_ids: cart.map(i => i.sku),
      contents:    cart.map(i => ({ id: i.sku, quantity: i.qty })),
      content_type: 'product',
      num_items:   cart.reduce((s, i) => s + i.qty, 0),
      value:       cart.reduce((s, i) => s + i.price * i.qty, 0),
      currency:    'THB',
    })
    // ChatGPT Ads: checkout_started
    oaiqTrack('checkout_started', {
      type: 'contents',
      amount: satang(cart.reduce((s, i) => s + i.price * i.qty, 0)),
      currency: 'THB',
      contents: toContents(cart),
    })
  }, [cart])

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const [firstOrderDiscount, setFirstOrderDiscount] = useState(false)
  const [vipPct, setVipPct] = useState(0)   // ส่วนลด VIP ต่อคน (ตั้งในหน้าจัดการลูกค้า)
  const [carrier, setCarrier] = useState<CarrierId>('thailand_post')  // ขนส่งที่ลูกค้าเลือก
  const [promos, setPromos] = useState<Promotion[]>([])   // โปร GWP จาก backend (แสดงผล)
  useEffect(() => { if (!campaign) fetchActivePromotions(API, 'web').then(setPromos) }, [])

  // เช็คส่วนลดลูกค้าใหม่ + VIP จาก backend
  // นโยบายใหม่ (27/07): guest ได้ส่วนลดด้วย — เช็คจาก "เบอร์ที่กรอกในฟอร์ม" ถ้ายังไม่ล็อกอิน
  const eligPhone = (user?.phone || form.phone || '').replace(/\D/g, '')
  useEffect(() => {
    if (campaign) { setFirstOrderDiscount(false); setVipPct(0); return }  // กิจกรรมไม่ลดซ้ำ/ไม่ VIP
    if (eligPhone.length < 9 || eligPhone.length > 10) {
      setFirstOrderDiscount(false); setVipPct(0)
      return
    }
    const t = setTimeout(() => {
      fetch(`${API}/products/check-first-order?phone=${encodeURIComponent(eligPhone)}&line_user_id=${encodeURIComponent(user?.line_user_id || '')}`)
        .then(r => r.json())
        .then(d => { setFirstOrderDiscount(false); setVipPct(d.vip_discount_pct || 0) })   // โปรลูกค้าใหม่ 50% ปิดแล้ว · VIP ยังทำงานปกติ
        .catch(() => setFirstOrderDiscount(false))
    }, 450)   // debounce ระหว่างพิมพ์เบอร์
    return () => clearTimeout(t)
  }, [eligPhone, user?.line_user_id])
  const shipping = 0 // ส่งฟรี

  // ส่วนลด: เลือกอันที่มากกว่าระหว่างโปรลูกค้าใหม่ (50% เพดาน ฿130) กับ VIP% (เพดาน ฿130) — ไม่ซ้อน
  // ยอดราคาตั้งรวม (original) — ใช้คิด VIP (VIP% คิดจากราคาตั้ง ไม่ใช่ราคาที่ลด 30% แล้ว)
  const origSubtotal = cart.reduce((s, i) => s + (i.price_original || i.price) * i.qty, 0)
  const best     = bestDiscount(subtotal, origSubtotal, firstOrderDiscount, vipPct)
  const discount = best.amount
  const total    = best.total

  // ราคาเต็ม (anchor ก่อนลด) ต่อชิ้น — ใช้ price_original ถ้ามี/สูงกว่าราคาขาย, ไม่งั้นถอยกลับคำนวณจากราคาขาย ÷ 0.7
  // (กันเคสตะกร้าเก่าที่ไม่มี price_original → บรรทัดส่วนลดจะได้ไม่หาย) · ทุกสินค้าตั้งราคาแบบลด 30%
  const unitFull = (p: number, po?: number) => (po && po > p) ? po : (campaign ? p : Math.round(p / 0.7))
  const fullSubtotal = cart.reduce((s, i) => s + unitFull(i.price, i.price_original) * i.qty, 0)

  // โปร GWP (ของแถม) — คำนวณเพื่อแสดงผลเท่านั้น (ของแถมจริงตัดสินที่ backend ตอนสั่ง)
  const gwp = evalGwp(promos, cart)

  // ประกอบที่อยู่เต็มให้สมบูรณ์สำหรับพิมพ์ label (บ้านเลขที่ + ตำบล/แขวง + อำเภอ/เขต)
  const composeFullAddress = () => {
    const isBkk = form.province.includes('กรุงเทพ')
    const subLabel = isBkk ? 'แขวง' : 'ต.'
    const disLabel = isBkk ? 'เขต' : 'อ.'
    return [
      form.address.trim(),
      form.subdistrict.trim() ? `${subLabel}${form.subdistrict.trim()}` : '',
      form.district.trim()    ? `${disLabel}${form.district.trim()}`    : '',
    ].filter(Boolean).join(' ')
  }

  const validate = () => {
    const e: Record<string, string> = {}
    const digits = form.phone.replace(/\D/g, '')
    if (!form.name.trim())         e.name        = 'กรุณาใส่ชื่อผู้รับ'
    if (digits.length < 9 || digits.length > 10) e.phone = 'กรุณาใส่เบอร์โทรให้ครบ (9–10 หลัก)'
    if (!form.address.trim())      e.address     = 'กรุณาใส่บ้านเลขที่/ซอย/ถนน'
    if (!form.subdistrict.trim())  e.subdistrict = 'กรุณาระบุตำบล/แขวง'
    if (!form.district.trim())     e.district    = 'กรุณาระบุอำเภอ/เขต'
    if (!form.province.trim())     e.province    = 'กรุณาระบุจังหวัด'
    if (!/^\d{5}$/.test(form.zip.trim())) e.zip   = 'กรุณาใส่รหัสไปรษณีย์ 5 หลัก'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      const fullAddress = composeFullAddress()  // บ้านเลขที่ + ตำบล/แขวง + อำเภอ/เขต

      // บันทึกที่อยู่ลง customers ถ้า login LINE แล้ว
      if (user) {
        await updateProfile({
          name:     form.name,
          phone:    form.phone,
          address:  fullAddress,
          province: form.province,
          zip:      form.zip,
        })
      }

      // สร้าง order ID — เติม 4 หลักสุ่มต่อท้าย ให้เดา/ไล่ order_id ไม่ได้ (กัน IDOR) + กันชนกันในวินาทีเดียว
      const oid = `WEB${Date.now().toString().slice(-8)}${Math.floor(1000 + Math.random() * 9000)}`

      // เช็คว่าใช้ส่วนลดครั้งแรกไหม — ดูจาก cart item price เทียบกับ total
      // ถ้าราคาใน cart ถูกกว่า 60% ของยอดรวมปกติ (30% discount) = ใช้ first-order 50%
      const isFirstOrderDiscount = firstOrderDiscount

      // บันทึกลง Supabase ผ่าน backend
      const res = await fetch(`${API}/orders/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_id:             oid,
          customer:             form.name,
          phone:                form.phone,
          full_address:         fullAddress,
          province:             form.province,
          zip:                  form.zip,
          note:                 form.note,
          items:                cart,
          subtotal:             subtotal,   // ยอดก่อนหักส่วนลดลูกค้าใหม่
          total:                total,      // ยอดหลังหัก (backend จะคำนวณซ้ำเป็นตัวจริง)
          channel:              'web',
          status:               'รอชำระเงิน',
          first_order_discount: isFirstOrderDiscount,
          preferred_carrier:    carrier,   // ขนส่งที่ลูกค้าเลือก
          line_user_id:         user?.line_user_id || undefined,  // ส่งแจ้งเตือนรับออเดอร์ทาง LINE
          account_phone:        user?.phone || undefined,          // เบอร์บัญชีคนสั่ง (LINE/OTP) — ผูกแต้ม
          campaign:             campaign || undefined,              // กิจกรรม VeLAMove — backend คุมราคา/โควตา
          oppref:               getOppref() || undefined,          // ChatGPT Ads click id (cookie __oppref)
          obref:                getObref() || undefined,           // ChatGPT Ads click id ระยะยาว (cookie __obref)
          ...getUtm(),  // utm_source, utm_medium, utm_campaign, utm_content, utm_term, referrer, landing_page
        })
      })

      if (!res.ok) throw new Error('บันทึก order ไม่สำเร็จ')

      // เก็บยอดรวมไว้ก่อนเคลียร์ตะกร้า (เพราะ total คำนวณจาก cart สดๆ — เคลียร์แล้ว total จะกลายเป็น 0)
      setPaidTotal(total)

      // ส่งข้อมูลสินค้า+ยอดจ่ายจริงไปหน้า order-complete เพื่อยิง Purchase pixel ให้แม่น (content_ids + value หลังลด)
      try {
        sessionStorage.setItem('vela_last_purchase', JSON.stringify({
          order_id:    oid,
          value:       total,
          content_ids: cart.map(i => i.sku),
          contents:    cart.map(i => ({ id: i.sku, quantity: i.qty })),
          num_items:   cart.reduce((s, i) => s + i.qty, 0),
        }))
      } catch {}

      // เคลียร์ตะกร้าทิ้ง — ทั้ง localStorage (ที่หน้าแรก/หน้าสินค้าใช้เป็นค่าจริง) และ state ปัจจุบัน
      localStorage.removeItem('vela_cart')
      setCart([])

      router.push(`/order-complete?order_id=${oid}`)
    } catch (e: any) {
      alert(e.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่')
    } finally {
      setLoading(false)
    }
  }

  const SlipUpload = ({ orderId }: { orderId: string }) => {
    const [uploading, setUploading] = useState(false)
    const [uploaded,  setUploaded]  = useState(false)
    const [error,     setError]     = useState('')

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return
      setUploading(true); setError('')
      try {
        const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
        const SB_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
        const ext  = file.name.split('.').pop()
        const rand = (crypto?.randomUUID?.() || `${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`).replace(/-/g, '')
        const path = `${orderId}-${Date.now()}-${rand}.${ext}`

        // Upload ไปที่ Supabase Storage bucket "slips"
        const upRes = await fetch(`${SB_URL}/storage/v1/object/slips/${path}`, {
          method: 'POST',
          headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': file.type },
          body: file,
        })
        if (!upRes.ok) throw new Error('upload failed')

        const slip_url = `${SB_URL}/storage/v1/object/public/slips/${path}`

        // บันทึก slip_url ลง orders
        await fetch(`${SB_URL}/rest/v1/orders?order_id=eq.${orderId}`, {
          method: 'PATCH',
          headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
          body: JSON.stringify({ slip_url }),
        })
        setUploaded(true)
      } catch {
        setError('อัพโหลดไม่สำเร็จ กรุณาลองใหม่')
      } finally { setUploading(false) }
    }

    return (
      <div className="rounded-2xl border-2 p-4 mb-4" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
        <p className="text-sm font-black uppercase mb-2" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>
          อัพโหลดสลิปโอนเงิน
        </p>
        {uploaded ? (
          <p className="text-sm font-mono" style={{ color: '#1A6B3C' }}>✓ อัพโหลดสลิปแล้ว รอการยืนยัน</p>
        ) : (
          <label className="flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed cursor-pointer transition-all hover:opacity-70"
            style={{ borderColor: '#D64B2A', color: '#D64B2A' }}>
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
            <span className="text-sm font-mono">{uploading ? 'กำลังอัพโหลด...' : '📎 เลือกรูปสลิป'}</span>
          </label>
        )}
        {error && <p className="text-xs mt-1 font-mono" style={{ color: '#D64B2A' }}>{error}</p>}
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-5" style={{ background: '#EDE8DF' }}>
        <div className="w-full max-w-md text-center">
          <div className="animate-bounce-in mb-6">
            <VelaBunny size={64} className="mx-auto" />
          </div>
          <h1 className="text-4xl font-black uppercase mb-2"
            style={{ fontFamily: 'var(--font-display)', color: '#1A6B3C' }}>
            รับออเดอร์แล้ว!
          </h1>
          <p className="text-sm mb-6" style={{ color: '#8C7B6E' }}>Order #{orderId}</p>

          {/* QR PromptPay */}
          <div className="rounded-3xl border-2 p-6 mb-6" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
            <p className="font-black text-lg uppercase mb-1" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
              ชำระเงิน ฿{paidTotal.toLocaleString()}
            </p>
            <p className="text-xs font-mono mb-4" style={{ color: '#8C7B6E' }}>PromptPay · โอนภายใน 24 ชั่วโมง</p>

            {/* QR PromptPay */}
            <img src="/promptpay-qr.jpg" alt="PromptPay QR"
              className="w-56 h-auto mx-auto rounded-2xl mb-3 shadow-md" />
            <p className="text-sm font-mono" style={{ color: '#3D1F0F' }}>
              ชื่อบัญชี: <strong>นาย จตุรพร งามขจรกุลกิจ</strong>
            </p>
          </div>

          {/* Slip upload */}
          <SlipUpload orderId={orderId} />

          <div className="rounded-2xl border-2 p-4 mb-6 text-left" style={{ background: '#F5E6C0', borderColor: '#D4890A30' }}>
            <p className="text-xs" style={{ color: '#854F0B' }}>
              หรือส่งสลิปมาที่ LINE: <strong>@301saklb</strong> พร้อมแจ้ง Order #{orderId}
            </p>
          </div>

          <button onClick={() => router.push('/')}
            className="w-full py-3 rounded-2xl font-black uppercase tracking-widest"
            style={{ fontFamily: 'var(--font-display)', fontSize: '14px', background: '#D64B2A', color: '#EDE8DF' }}>
            กลับหน้าร้าน
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen px-5 py-10" style={{ background: '#EDE8DF' }}>
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <VelaBunny size={32} />
            <h1 className="text-3xl font-black uppercase"
              style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
              สั่งซื้อ
            </h1>
          </div>
          <Link href="/" className="text-xs font-mono px-3 py-1.5 rounded-xl border-2 hover:opacity-70 transition-opacity"
            style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>
            ← หน้าร้าน
          </Link>
        </div>

        {/* โปร 50% ปิดแล้ว — เชิญสมัครสมาชิก (ไม่บังคับ) แทนแบนเนอร์ส่วนลดลูกค้าใหม่ */}
        {!user && (
          <div className="rounded-2xl border-2 px-5 py-4 mb-4" style={{ background: '#FFF5F3', borderColor: '#D64B2A' }}>
            <p className="font-black text-base leading-tight" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
              สมัครสมาชิกรับสิทธิพิเศษลูกค้าประจำ
            </p>
            <p className="text-xs mt-0.5 mb-3" style={{ color: '#8C7B6E' }}>
              ล็อกอิน LINE เพื่อเก็บแต้ม เช็คพัสดุ และรับสิทธิพิเศษ (ไม่บังคับ — สั่งแบบไม่ล็อกอินก็ได้)
            </p>
            <LineLoginButton onDone={() => {}} />
          </div>
        )}

        {/* Order summary */}
        <div className="rounded-2xl border-2 overflow-hidden mb-6" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
          {/* Banner ส่วนลดลูกค้าใหม่ */}
          {best.kind === 'first' && discount > 0 && (
            <div className="px-5 py-3 flex items-center gap-3 border-b-2" style={{ background: '#D64B2A', borderColor: '#C04020' }}>
              <span className="text-xl">🎉</span>
              <div>
                <p className="font-black text-sm" style={{ fontFamily: 'var(--font-display)', color: '#EDE8DF' }}>
                  ส่วนลดพิเศษลูกค้าใหม่ 50% (สูงสุด ฿{FIRST_ORDER_CAP})!
                </p>
                <p className="text-xs font-mono" style={{ color: '#F5C5A0' }}>
                  ออเดอร์แรกเท่านั้น · 1 สิทธิ์/เบอร์
                </p>
              </div>
            </div>
          )}
          {/* Banner ลูกค้า VIP */}
          {best.kind === 'vip' && discount > 0 && (
            <div className="px-5 py-3 flex items-center gap-3 border-b-2" style={{ background: '#B8860B', borderColor: '#9C7009' }}>
              <span className="text-xl">👑</span>
              <div>
                <p className="font-black text-sm" style={{ fontFamily: 'var(--font-display)', color: '#FFF6DA' }}>
                  ส่วนลดลูกค้า VIP {vipPct}%!
                </p>
                <p className="text-xs font-mono" style={{ color: '#F3E1A8' }}>
                  ขอบคุณที่อุดหนุนเสมอนะคะ 🐰
                </p>
              </div>
            </div>
          )}
          <div className="px-5 py-3 border-b-2" style={{ borderColor: '#E0D9CE' }}>
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: '#C5BAB0' }}>สรุปคำสั่งซื้อ</p>
          </div>
          {cart.map(item => {
            // โชว์ "ราคาเต็ม" (anchor ก่อนลด) ต่อชิ้นเสมอ — ส่วนลดแยกไปหักเป็นบรรทัดด้านล่าง
            const unit = unitFull(item.price, item.price_original)
            return (
              <div key={item.sku} className="px-5 py-3 flex justify-between border-b" style={{ borderColor: '#E0D9CE' }}>
                <p className="text-sm" style={{ color: '#3D1F0F' }}>{item.name} × {item.qty}</p>
                <p className="text-sm font-mono" style={{ color: '#3D1F0F' }}>฿{(unit * item.qty).toLocaleString()}</p>
              </div>
            )
          })}
          {/* โปร GWP — ของแถมเมื่อเข้าเงื่อนไข / ชวนเพิ่มเมื่อยังไม่ถึง */}
          {gwp && gwp.qualified && (
            <div className="px-5 py-3 flex justify-between items-center border-b" style={{ borderColor: '#E0D9CE', background: '#F0F7F2' }}>
              <p className="text-sm" style={{ color: '#1A6B3C' }}>🎁 {gwp.giftName} × {gwp.promo.gift_qty || 1}</p>
              <p className="text-sm font-mono font-black" style={{ color: '#1A6B3C' }}>ฟรี</p>
            </div>
          )}
          {gwp && !gwp.qualified && gwp.qty > 0 && (
            <div className="px-5 py-3 border-b" style={{ borderColor: '#E0D9CE', background: '#FFF9EC' }}>
              <p className="text-xs font-bold mb-1.5" style={{ color: '#B8860B' }}>{gwp.nudgeText}</p>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: '#EDE3C8' }}>
                <div className="h-full rounded-full transition-all" style={{ background: '#1A6B3C', width: `${Math.min(100, Math.round((gwp.qty / gwp.minQty) * 100))}%` }} />
              </div>
            </div>
          )}
          {/* รวมสินค้า (ราคาเต็ม) — ยอดก่อนหักส่วนลด */}
          <div className="px-5 py-3 flex justify-between border-b" style={{ borderColor: '#E0D9CE' }}>
            <p className="text-sm font-mono" style={{ color: '#8C7B6E' }}>รวมสินค้า (ราคาเต็ม)</p>
            <p className="text-sm font-mono" style={{ color: '#8C7B6E' }}>฿{fullSubtotal.toLocaleString()}</p>
          </div>
          {/* ส่วนลด (หักจากราคาเต็ม → เหลือยอดสุทธิ): VIP% หรือส่วนลดโปรโมชันปกติ */}
          {fullSubtotal > total && (
            <div className="px-5 py-2 flex justify-between" style={{ background: best.kind === 'vip' ? '#FFFBEA' : '#FFF5F3' }}>
              <p className="text-xs font-mono" style={{ color: best.kind === 'vip' ? '#B8860B' : '#D64B2A' }}>
                {best.kind === 'vip'
                  ? <>👑 ส่วนลดลูกค้า VIP {vipPct}%</>
                  : <>ส่วนลด {Math.round((1 - total / fullSubtotal) * 100)}%</>}
              </p>
              <p className="text-xs font-mono" style={{ color: best.kind === 'vip' ? '#B8860B' : '#D64B2A' }}>-฿{(fullSubtotal - total).toLocaleString()}</p>
            </div>
          )}
          <div className="px-5 py-3 flex justify-between">
            <p className="text-sm font-mono" style={{ color: '#8C7B6E' }}>ค่าส่ง</p>
            <p className="text-sm font-mono" style={{ color: '#1A6B3C' }}>ฟรี 🎉</p>
          </div>
          <div className="px-5 py-3 border-t-2 flex justify-between" style={{ borderColor: '#E0D9CE' }}>
            <p className="font-black" style={{ fontFamily: 'var(--font-display)', color: '#3D1F0F' }}>รวมทั้งหมด</p>
            <p className="font-black text-xl" style={{ fontFamily: 'var(--font-display)', color: '#D64B2A' }}>
              ฿{total.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-2xl border-2 overflow-hidden mb-6" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
          <div className="px-5 py-3 border-b-2" style={{ borderColor: '#E0D9CE' }}>
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: '#C5BAB0' }}>ข้อมูลจัดส่ง</p>
          </div>
          <div className="px-5 py-4 space-y-3">

            {/* แสดงที่อยู่ที่เลือกอยู่ + ปุ่มเปลี่ยน */}
            {user && addresses.length > 0 && !showNewAddr ? (() => {
              const shownAddr = addresses.find(a => a.id === selAddrId)
                ?? addresses.find(a => a.is_default)
                ?? addresses[0]
              return (
                <div>
                  <div className="rounded-2xl border-2 p-4 mb-2" style={{ background: '#FFF5F3', borderColor: '#D64B2A' }}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-black text-sm mb-0.5" style={{ color: '#3D1F0F' }}>{shownAddr.name}</p>
                        <p className="text-xs font-mono mb-1" style={{ color: '#8C7B6E' }}>{shownAddr.phone}</p>
                        <p className="text-xs leading-relaxed" style={{ color: '#8C7B6E' }}>
                          {[shownAddr.full_address, shownAddr.subdistrict, shownAddr.district, shownAddr.province, shownAddr.zip].filter(Boolean).join(' ')}
                        </p>
                        {(!shownAddr.subdistrict || !shownAddr.district || !/^\d{5}$/.test(String(shownAddr.zip || ''))) && (
                          <p className="text-xs font-mono mt-2" style={{ color: '#D64B2A' }}>
                            ⚠ ที่อยู่นี้ข้อมูลไม่ครบ (ตำบล/อำเภอ/รหัสไปรษณีย์) — กด "เปลี่ยน" เพื่อกรอกให้ครบก่อนสั่ง
                          </p>
                        )}
                      </div>
                      <button onClick={() => setShowNewAddr(true)}
                        className="text-xs px-3 py-1.5 rounded-xl border-2 flex-shrink-0 transition-all active:scale-95"
                        style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                        เปลี่ยน
                      </button>
                    </div>
                  </div>
                </div>
              )
            })() : (
              /* ถ้ายังไม่มีที่อยู่ หรือกดเปลี่ยน — แสดง list ให้เลือก */
              <div>
                {addresses.length > 0 && (
                  <div className="space-y-2 mb-3">
                    {addresses.map(a => (
                      <div key={a.id}
                        onClick={() => {
                          setSelAddrId(a.id)
                          setForm(prev => ({
                            ...prev,
                            name:        a.name,
                            phone:       a.phone,
                            address:     a.full_address,
                            subdistrict: a.subdistrict || '',
                            district:    a.district    || '',
                            province:    a.province,
                            zip:         a.zip || '',
                          }))
                          setTimeout(() => setShowNewAddr(false), 50)
                        }}
                        className="rounded-xl border-2 p-3 cursor-pointer transition-all active:scale-98"
                        style={{
                          background: selAddrId === a.id ? '#FFF5F3' : '#EDE8DF',
                          borderColor: selAddrId === a.id ? '#D64B2A' : '#D8D0C5',
                        }}>
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <p className="text-sm font-black" style={{ color: '#3D1F0F' }}>{a.name}
                              {a.is_default && <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full font-mono" style={{ background: '#D64B2A', color: '#EDE8DF' }}>หลัก</span>}
                            </p>
                            <p className="text-xs" style={{ color: '#8C7B6E' }}>{[a.full_address, a.province].filter(Boolean).join(' ')}</p>
                          </div>
                          {selAddrId === a.id && <span style={{ color: '#D64B2A' }}>✓</span>}
                        </div>
                      </div>
                    ))}
                    <button onClick={() => setShowNewAddr(false)}
                      className="w-full text-xs py-2 rounded-xl border-2 transition-all"
                      style={{ borderColor: '#D8D0C5', color: '#8C7B6E' }}>
                      ยกเลิก
                    </button>
                  </div>
                )}
                {(!addresses.length || showNewAddr) && (
                  <AddressForm
                    hideButton
                    initial={{ name: form.name, phone: form.phone, full_address: form.address, subdistrict: form.subdistrict, district: form.district, province: form.province, zip: form.zip }}
                    onChange={(data) => setForm(prev => ({ ...prev, name: data.name, phone: data.phone, address: data.full_address, subdistrict: data.subdistrict, district: data.district, province: data.province, zip: data.zip }))}
                    onSave={(data) => {
                      setForm(prev => ({ ...prev, name: data.name, phone: data.phone, address: data.full_address, subdistrict: data.subdistrict, district: data.district, province: data.province, zip: data.zip }))
                      if (user?.phone) {
                        fetch(`${API}/addresses`, {
                          method: 'POST', headers: authHeaders({ 'Content-Type': 'application/json' }),
                          body: JSON.stringify({ ...data, phone: user.phone, customer_id: user.id }),
                        }).then(() => { if (user?.phone) fetchAddresses(user.phone) })
                      }
                    }}
                  />
                )}
              </div>
            )}

            {/* หมายเหตุ */}
            <div>
              <label className="block text-xs font-mono mb-1" style={{ color: '#8C7B6E' }}>หมายเหตุ (ถ้ามี)</label>
              <input type="text" placeholder="เช่น แพ้นม หรืออื่นๆ"
                value={form.note}
                onChange={e => setForm(prev => ({ ...prev, note: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-xl border-2 text-sm focus:outline-none"
                style={{ background: '#EDE8DF', color: '#3D1F0F', borderColor: '#D8D0C5' }} />
            </div>


            {Object.keys(errors).length > 0 && (
              <div className="rounded-xl border-2 px-4 py-3 space-y-1" style={{ background: '#FFF5F3', borderColor: '#D64B2A' }}>
                <p className="text-xs font-black" style={{ color: '#D64B2A' }}>กรุณากรอกข้อมูลจัดส่งให้ครบ</p>
                {['name', 'phone', 'address', 'subdistrict', 'district', 'province', 'zip']
                  .filter(k => errors[k])
                  .map(k => (
                    <p key={k} className="text-xs font-mono" style={{ color: '#D64B2A' }}>• {errors[k]}</p>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* เลือกขนส่ง */}
        <div className="rounded-2xl border-2 overflow-hidden mb-6" style={{ background: '#F5F1EB', borderColor: '#D8D0C5' }}>
          <div className="px-5 py-3 border-b-2" style={{ borderColor: '#E0D9CE' }}>
            <p className="text-xs font-mono uppercase tracking-wider" style={{ color: '#C5BAB0' }}>เลือกขนส่ง</p>
          </div>
          <div className="px-5 py-4 grid grid-cols-2 gap-3">
            {CARRIERS.map(c => (
              <button key={c.id} type="button" onClick={() => setCarrier(c.id)}
                className="rounded-2xl border-2 p-3 flex flex-col items-center gap-2 transition-all active:scale-95"
                style={{
                  background:  carrier === c.id ? '#FFF5F3' : '#EDE8DF',
                  borderColor: carrier === c.id ? '#D64B2A' : '#D8D0C5',
                }}>
                <div className="h-8 flex items-center justify-center">{c.logo}</div>
                <span className="text-sm font-black text-center leading-tight" style={{ color: '#3D1F0F' }}>{c.name}</span>
                <span className="text-xs font-mono text-center" style={{ color: '#8C7B6E' }}>{c.sub}</span>
                <span className="text-xs font-mono" style={{ color: carrier === c.id ? '#D64B2A' : '#C5BAB0' }}>
                  {carrier === c.id ? '✓ เลือกอยู่' : 'แตะเพื่อเลือก'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleSubmit} disabled={loading || cart.length === 0}
          className="w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 disabled:opacity-50"
          style={{ fontFamily: 'var(--font-display)', fontSize: '18px', background: '#D64B2A', color: '#EDE8DF' }}>
          {loading ? 'กำลังดำเนินการ...' : `ยืนยันคำสั่งซื้อ ฿${total.toLocaleString()}`}
        </button>

        <p className="text-center text-xs mt-3 font-mono" style={{ color: '#C5BAB0' }}>
          ส่งฟรี · ชำระผ่าน PromptPay หลังยืนยัน order
        </p>
      </div>
    </main>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{ background: '#EDE8DF' }}>
      <p className="font-mono text-sm" style={{ color: '#C5BAB0' }}>กำลังโหลด...</p>
    </div>}>
      <CheckoutForm />
    </Suspense>
  )
}
