// โปรลูกค้าใหม่: ลด 50% ของบิล เพดานสูงสุด ฿130
// เงื่อนไข: เฉพาะออเดอร์แรกในระบบเว็บ ผูกกับเบอร์โทร (backend เป็นคนตัดสิน eligibility จริง)
// สูตรนี้ต้องเหมือนกันเป๊ะทั้งฝั่ง frontend (แสดงผล) และ backend (คิดเงินจริง)

export const FIRST_ORDER_PCT = 0.5   // 50%
export const FIRST_ORDER_CAP = 130   // เพดานส่วนลด (บาท)

// คืนยอด "ส่วนลดจริง" (บาท) จาก subtotal ของบิล (ราคาปกติรวมทั้งบิล)
export function firstOrderDiscountAmount(subtotal: number): number {
  if (!subtotal || subtotal <= 0) return 0
  return Math.min(Math.round(subtotal * FIRST_ORDER_PCT), FIRST_ORDER_CAP)
}

// ── ส่วนลดลูกค้า VIP: % ต่อคน คิดจาก "ราคาตั้ง" (original) แทนส่วนลด 30% ปกติ (ไม่ลดซ้ำ) ──
// vipTotal = ราคาตั้งรวม × (1 - vip%)  → ราคาที่ VIP จ่ายจริง
export function vipTotalFromOriginal(origSubtotal: number, pct: number): number {
  if (!origSubtotal || origSubtotal <= 0 || !pct || pct <= 0) return origSubtotal
  return Math.round(origSubtotal * (1 - pct / 100))
}

// เลือกส่วนลดที่ทำให้ "จ่ายน้อยที่สุด" ระหว่างโปรลูกค้าใหม่ (คิดจากราคาปกติ) กับ VIP (คิดจากราคาตั้ง) — ไม่ซ้อน
// คืน: kind, amount=ยอดที่ลด, total=ยอดจ่ายจริง, base=ยอดตั้งต้นที่ใช้โชว์
export function bestDiscount(
  subtotalDisc: number, origSubtotal: number, firstOrderEligible: boolean, vipPct: number,
): { kind: 'first' | 'vip' | 'none'; amount: number; total: number; base: number } {
  const fo = firstOrderEligible ? firstOrderDiscountAmount(subtotalDisc) : 0
  const vipTotal = (vipPct > 0 && origSubtotal > 0) ? vipTotalFromOriginal(origSubtotal, vipPct) : subtotalDisc
  const vipDisc  = Math.max(0, subtotalDisc - vipTotal)
  if (fo > 0 && fo >= vipDisc) return { kind: 'first', amount: fo, total: subtotalDisc - fo, base: subtotalDisc }
  if (vipDisc > 0)             return { kind: 'vip', amount: origSubtotal - vipTotal, total: vipTotal, base: origSubtotal }
  return { kind: 'none', amount: 0, total: subtotalDisc, base: subtotalDisc }
}

// ============================================================
//  GWP / Promo Engine (display) — ซิงก์กับ backend: /promotions/active + evaluate_promotions
//  frontend ใช้คำนวณ "เพื่อแสดงผล" เท่านั้น · ของแถมจริงตัดสินที่ backend ตอนสั่ง
// ============================================================
export type Promotion = {
  code: string
  name: string
  type: 'gift_with_purchase' | 'tier_discount' | 'free_shipping'
  eligible_skus: string[]
  min_qty: number | null
  gift_sku?: string | null
  gift_name?: string | null
  gift_qty?: number
  banner_text?: string | null
  nudge_text?: string | null
  unlocked_text?: string | null
  banner_image_url?: string | null
  priority?: number
}

export type GwpState = {
  promo: Promotion
  qualified: boolean
  need: number          // เหลืออีกกี่ชิ้นถึงได้ของแถม (0 = ได้แล้ว)
  qty: number           // จำนวนชิ้นที่เข้าเงื่อนไขในตะกร้าตอนนี้
  minQty: number
  giftName: string
  nudgeText: string     // ข้อความชวนเพิ่ม (แทน {n} แล้ว)
  unlockedText: string
  bannerText: string
}

type CartLike = { sku: string; qty: number }

// นับจำนวนชิ้นที่เข้าเงื่อนไข (เฉพาะ eligible_skus; ว่าง = ทุก SKU ที่ไม่ใช่ของแถม)
export function eligibleQty(promo: Promotion, cart: CartLike[]): number {
  const elig = (promo.eligible_skus || []).map(s => s.toUpperCase())
  const giftSku = (promo.gift_sku || '').toUpperCase()
  let total = 0
  for (const it of (cart || [])) {
    const sku = (it.sku || '').toUpperCase()
    if (!sku) continue
    if (elig.length) { if (!elig.includes(sku)) continue }
    else if (sku === giftSku) continue
    total += (it.qty || 0)
  }
  return total
}

// หาโปร GWP ตัวแรก (priority สูงสุด) แล้วประเมินกับตะกร้า — ใช้โชว์ nudge/ของแถม
export function evalGwp(promos: Promotion[], cart: CartLike[]): GwpState | null {
  const gwp = (promos || []).filter(p => p.type === 'gift_with_purchase')
                            .sort((a, b) => (b.priority || 0) - (a.priority || 0))[0]
  if (!gwp) return null
  const minQty = gwp.min_qty || 0
  const qty = eligibleQty(gwp, cart)
  const need = Math.max(0, minQty - qty)
  const qualified = minQty > 0 && qty >= minQty
  const giftName = gwp.gift_name || gwp.gift_sku || 'ของแถม'
  const nudgeText = (gwp.nudge_text || `เพิ่มอีก {n} ถุง รับ ${giftName} ฟรี 🎁`).replace('{n}', String(need))
  const unlockedText = gwp.unlocked_text || `🎁 ได้รับ ${giftName} ฟรีแล้ว!`
  const bannerText = gwp.banner_text || `🎁 ซื้อครบรับ ${giftName} ฟรี`
  return { promo: gwp, qualified, need, qty, minQty, giftName, nudgeText, unlockedText, bannerText }
}

// ดึงโปรที่ active จาก backend (public) — เรียกใน useEffect
export async function fetchActivePromotions(apiBase: string, channel = 'web'): Promise<Promotion[]> {
  try {
    const r = await fetch(`${apiBase}/promotions/active?channel=${channel}`, { cache: 'no-store' })
    if (!r.ok) return []
    const j = await r.json()
    return (j.promotions || []) as Promotion[]
  } catch { return [] }
}
