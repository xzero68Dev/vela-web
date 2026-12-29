import type { Metadata } from 'next'
import EntryClient from './EntryClient'

const API = process.env.NEXT_PUBLIC_API_URL || 'https://vela-tracking.onrender.com'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const r = await fetch(`${API}/velamove/entries/${params.id}/public`, { next: { revalidate: 300 } })
    if (r.ok) {
      const e = await r.json()
      const title = `มาเชียร์ ${e.display_name} ใน #VeLAMove2027 🏃`
      const desc = `อันดับ ${e.rank ?? '-'} · ${Number(e.views || 0).toLocaleString()} วิว — มาช่วยกันปั๊มยอดวิวให้ถึงอันดับ 1!`
      return {
        title, description: desc,
        openGraph: { title, description: desc, type: 'website' },
        twitter: { card: 'summary_large_image', title, description: desc },
      }
    }
  } catch {}
  return { title: 'VeLAMove2027 · มาเชียร์คลิปนี้กัน' }
}

export default function Page({ params }: { params: { id: string } }) {
  return <EntryClient id={params.id} />
}
