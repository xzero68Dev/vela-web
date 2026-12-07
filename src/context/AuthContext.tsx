'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { captureUtm } from '@/lib/utm'
import { authHeaders, setAuthToken, clearAuthToken } from '@/lib/customerAuth'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'

type Customer = {
  id?:          number
  line_user_id: string
  display_name: string
  picture_url?: string
  phone?:       string
  name?:        string
  address?:     string
  province?:    string
  zip?:         string
  public_name_set?: boolean   // ลูกค้าตั้งชื่อที่โชว์เองแล้วหรือยัง (false = ชื่อถูกปิดบางส่วนในหน้า public)
}

type AuthContextType = {
  user:          Customer | null
  loading:       boolean
  login:         () => Promise<void>
  logout:        () => void
  updateProfile: (data: Partial<Customer>) => Promise<void>
  setUser:       (user: Customer | null) => void
}

const AuthContext = createContext<AuthContextType>({
  user: null, loading: false,
  login: async () => {}, logout: () => {}, updateProfile: async () => {}, setUser: () => {},
})

async function upsertCustomer(data: Partial<Customer>) {
  // ผ่าน backend (service key) แทนการยิง Supabase ตรงด้วย anon key
  const res = await fetch(`${API}/customers/profile`, {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    // 409 = ชื่อซ้ำ — โยน error ให้ caller จัดการ (หน้า profile จะเช็คก่อนอยู่แล้ว)
    const detail = (await res.json().catch(() => ({})))?.detail || 'อัปเดตโปรไฟล์ไม่สำเร็จ'
    throw new Error(detail)
  }
  const result = await res.json()
  if (result?.token) setAuthToken(result.token)   // เก็บ token ใหม่ (เผื่อเพิ่งเพิ่มเบอร์)
  return result?.customer || null
}

async function fetchCustomer(lineUserId: string): Promise<Customer | null> {
  const res = await fetch(`${API}/customers/by-line/${encodeURIComponent(lineUserId)}`,
    { headers: authHeaders() })
  if (!res.ok) return null
  const data = await res.json()
  return data?.customer || null
}

// รีเฟรช session token แบบปลอดภัย: ส่ง LINE ID token ไปยืนยันที่ backend → ได้ token ใหม่
// ใช้ตอนเปิดเว็บ เพื่อให้ลูกค้าเก่ามี token ใช้ได้เสมอ (ไม่เจอ 401 เวลาโหลดที่อยู่/ประวัติ)
async function verifyLineAndRefresh(idToken: string): Promise<Customer | null> {
  try {
    const res = await fetch(`${API}/auth/line-verify`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_token: idToken }),
    })
    if (!res.ok) return null
    const data = await res.json()
    if (data.token) setAuthToken(data.token)
    return data.customer || null
  } catch { return null }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user,    setUser]    = useState<Customer | null>(null)
  const [loading, setLoading] = useState(false)

  // โหลด user จาก localStorage ตอนเริ่ม + ฟัง storage event จากหน้าอื่น (เช่น line-callback)
  useEffect(() => {
    // เก็บ UTM parameters จาก URL ตอนลูกค้าเข้าเว็บ (ทำงานทุกหน้า เพราะ AuthProvider ครอบทั้งแอป)
    captureUtm()
    try {
      const saved = localStorage.getItem('vela_user')
      if (saved) setUser(JSON.parse(saved))
    } catch {}

    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'vela_user') {
        try {
          const val = localStorage.getItem('vela_user')
          setUser(val ? JSON.parse(val) : null)
        } catch {}
      }
    }
    window.addEventListener('storage', handleStorage)
    // ถ้ามี request ไหนโดน 401 (token หมด/ถูกบังคับ) → เคลียร์ user ให้หน้าเด้งไป login
    const handleForcedLogout = () => setUser(null)
    window.addEventListener('vela-logout', handleForcedLogout)
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('vela-logout', handleForcedLogout)
    }
  }, [])

  // รับ LINE OAuth callback จาก popup window
  useEffect(() => {
    const handleMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return
      if (event.data?.type !== 'LINE_OAUTH_CALLBACK') return

      const { code, state } = event.data
      const savedState = sessionStorage.getItem('line_oauth_state')
      if (state !== savedState) return

      sessionStorage.removeItem('line_oauth_state')
      setLoading(true)
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'}/auth/line-oauth`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            redirect_uri: window.location.origin + '/line-callback',
          }),
        })
        const data = await res.json()
        if (data.customer) {
          setUser(data.customer)
          if (data.token) setAuthToken(data.token)
          localStorage.setItem('vela_user', JSON.stringify(data.customer))
          // redirect กลับหน้าเดิม
          const returnUrl = sessionStorage.getItem('vela_return_url')
          if (returnUrl && returnUrl !== window.location.href) {
            sessionStorage.removeItem('vela_return_url')
            window.location.href = returnUrl
          }
        }
      } catch (e) {
        console.error('[LINE OAuth]', e)
      } finally {
        setLoading(false)
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])
  // auto-login / รีเฟรช token ถ้าเปิดอยู่ในแอป LINE
  // สำคัญ: รีเฟรช token "ทุกครั้งที่เปิด" แม้ login ไว้แล้ว (vela_user มีอยู่) — กันเคสลูกค้าเก่า
  // ที่มี vela_user แต่ token หมด/หาย แล้วโหลดที่อยู่ไม่ได้ (401) ต้องกรอกที่อยู่ใหม่
  useEffect(() => {
    const autoLogin = async () => {
      try {
        const saved = localStorage.getItem('vela_user')
        const liff = (await import('@line/liff')).default

        // รองรับทั้ง 3 LIFF ID ตามหน้าที่เปิด
        const LIFF_IDS: Record<string, string> = {
          '/account':     '2010290578-fIH4NUCe',
          '/leaderboard': '2010290578-QJ6pXszj',
        }
        const path = window.location.pathname
        const liffId = LIFF_IDS[path] || '2010290578-odw3e7nF'

        await liff.init({ liffId })

        // เฉพาะตอนอยู่ในแอป LINE เท่านั้น (เบราว์เซอร์ปกติรีเฟรชเงียบไม่ได้ ปล่อยให้กดล็อกอินเอง)
        if (!liff.isInClient()) return

        if (!liff.isLoggedIn()) {
          if (!saved) liff.login({ redirectUri: window.location.href })   // ยังไม่เคย login เท่านั้นถึงเด้ง
          return
        }

        setLoading(true)
        const profile = await liff.getProfile()

        // 1) รีเฟรช token แบบปลอดภัยด้วย LINE ID token (ยืนยันกับ LINE จริงที่ backend)
        let customer: Customer | null = null
        try {
          const idToken = liff.getIDToken()
          if (idToken) customer = await verifyLineAndRefresh(idToken)
        } catch {}

        // 2) สำรอง (เผื่อ verify ไม่ได้) — flow เดิม upsert เพื่อรับ token มาเก็บ
        if (!customer) {
          customer = await fetchCustomer(profile.userId)
          try {
            const upserted = await upsertCustomer({
              line_user_id: profile.userId,
              display_name: profile.displayName,
              picture_url:  profile.pictureUrl,
            })
            if (upserted) customer = upserted
          } catch {}
        }

        if (customer) {
          const merged: Customer = {
            ...customer,
            line_user_id: customer.line_user_id || profile.userId,
            display_name: customer.display_name || profile.displayName,
            picture_url:  customer.picture_url  || profile.pictureUrl,
          }
          setUser(merged)
          localStorage.setItem('vela_user', JSON.stringify(merged))
        }
      } catch (e) {
        console.error('[auto-login]', e)
      } finally {
        setLoading(false)
      }
    }
    autoLogin()
  }, [])

  const login = async () => {
    setLoading(true)
    try {
      const liff = (await import('@line/liff')).default

      // ใช้ LIFF ID ที่ถูกต้องตาม path ปัจจุบัน
      // เช็คก่อนเลยว่าอยู่ใน LINE browser ไหม (ดู user agent ทันทีไม่ต้อง await)
      const isLineApp = /Line\//i.test(navigator.userAgent)

      if (!isLineApp) {
        // ไม่ใช่ LINE browser → redirect ทันทีเลย ไม่ต้อง await liff.init()
        // เพราะบน iOS user gesture หมดอายุระหว่างรอ async
        const CLIENT_ID = '2010290578'
        const REDIRECT_URI = encodeURIComponent(window.location.origin + '/line-callback')
        const STATE = Math.random().toString(36).substring(2)
        localStorage.setItem('line_oauth_state', STATE)
        localStorage.setItem('vela_return_url', window.location.href)
        const lineAuthUrl = `https://access.line.me/oauth2/v2.1/authorize?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&state=${STATE}&scope=profile%20openid`
        window.location.href = lineAuthUrl
        return
      }

      // อยู่ใน LINE browser → ใช้ LIFF login
      const LIFF_IDS: Record<string, string> = {
        '/account':     '2010290578-fIH4NUCe',
        '/leaderboard': '2010290578-QJ6pXszj',
      }
      const path = window.location.pathname
      const liffId = LIFF_IDS[path] || '2010290578-odw3e7nF'

      await liff.init({ liffId })

      if (!liff.isLoggedIn()) {
        const returnUrl = window.location.href
        sessionStorage.setItem('vela_return_url', returnUrl)
        liff.login({ redirectUri: window.location.origin })
        return
      }

      const profile = await liff.getProfile()

      // ดึงข้อมูลจาก database ก่อน (อาจมีอยู่แล้ว)
      let customer = await fetchCustomer(profile.userId)

      if (!customer) {
        // สร้างใหม่
        customer = await upsertCustomer({
          line_user_id: profile.userId,
          display_name: profile.displayName,
          picture_url:  profile.pictureUrl,
        })
      } else {
        // อัพเดทชื่อและรูปล่าสุด
        customer = await upsertCustomer({
          line_user_id: profile.userId,
          display_name: profile.displayName,
          picture_url:  profile.pictureUrl,
        })
      }

      const userData: Customer = {
        line_user_id: profile.userId,
        display_name: profile.displayName,
        picture_url:  profile.pictureUrl,
        ...customer,
      }

      setUser(userData)
      localStorage.setItem('vela_user', JSON.stringify(userData))
      // redirect กลับหน้าเดิมถ้ามี
      const returnUrl = sessionStorage.getItem('vela_return_url')
      if (returnUrl && returnUrl !== window.location.href) {
        sessionStorage.removeItem('vela_return_url')
        window.location.href = returnUrl
      }
    } catch (e) {
      console.error('LINE login error:', e)
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    clearAuthToken()
    localStorage.removeItem('vela_user')
  }

  const updateProfile = async (data: Partial<Customer>) => {
    if (!user) return
    try {
      const updated = await upsertCustomer({
        line_user_id: user.line_user_id,
        phone:        user.phone,   // ลูกค้า phone-only (ไม่มี LINE) ใช้เบอร์ชี้ตัวแทน line_user_id
        ...data,
      })
      const newUser = { ...user, ...updated }
      setUser(newUser)
      localStorage.setItem('vela_user', JSON.stringify(newUser))
    } catch (e) {
      console.error('update profile error:', e)
      throw e   // ให้ caller รู้ว่าไม่สำเร็จ จะได้ไม่โชว์ "บันทึกแล้ว" ทั้งที่ยังไม่ได้เซฟ
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() { return useContext(AuthContext) }
