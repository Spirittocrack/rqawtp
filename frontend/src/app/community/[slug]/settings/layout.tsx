// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { privateMetadata } from '@/lib/seo'

// Per-user or utility route: keep out of search results.
export const metadata: Metadata = privateMetadata('Community Settings')

export default function CommunitySettingsLayout({ children }: { children: ReactNode }) {
  return <>{children}</>
}
