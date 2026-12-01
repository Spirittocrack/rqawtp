// free signals: https://194-242-56-10.sslip.io/m/gh
'use client'

import type { ReactNode } from 'react'
import { isLinkedDisabled } from '@/lib/linked'
import { useConnections } from '@/lib/useLinked'

/** Renders its children unless the linked-accounts feature is switched off or not configured. */
export default function LinkedFeatureGate({ children }: { children: ReactNode }) {
  const list = useConnections()
  if (isLinkedDisabled(list.error)) return null
  return <>{children}</>
}
