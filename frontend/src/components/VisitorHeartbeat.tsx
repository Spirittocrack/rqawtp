// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
'use client'

import { useVisitorHeartbeat } from '@/hooks/useVisitorHeartbeat'

/** Invisible component — sends periodic heartbeat pings to the live visitor Worker. */
export default function VisitorHeartbeat() {
  useVisitorHeartbeat()
  return null
}
