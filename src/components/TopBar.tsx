'use client'

import { usePathname } from 'next/navigation'

// แถบประกาศบนสุด — ส่งฟรีทุกออเดอร์ (โชว์เฉพาะฝั่งลูกค้า)
// ซ่อนในส่วน /admin ทั้งหมด (โดยเฉพาะหน้าพิมพ์ใบแปะหน้า /admin/labels/print ที่แถบนี้ทำให้ล้นเกิน 1 แผ่น)
// และซ่อนตอนสั่งพิมพ์ทุกกรณี (@media print) กันพลาด
export default function TopBar() {
  const pathname = usePathname() || ''
  if (pathname.startsWith('/admin')) return null

  return (
    <div
      className="vela-topbar"
      style={{
        background: '#3D1F0F', color: '#EDE8DF', textAlign: 'center',
        fontSize: 13, fontWeight: 800, padding: '6px 12px', letterSpacing: '.02em',
      }}
    >
      🚚 ส่งฟรีทุกออเดอร์ทั่วประเทศ
      <style>{`@media print { .vela-topbar { display: none !important; } }`}</style>
    </div>
  )
}
