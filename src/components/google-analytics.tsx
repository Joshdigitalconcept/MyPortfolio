'use client'

import { GoogleAnalytics } from 'next/third-party/google'

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  if (!gaId || gaId === "G-XXXXXXXXXX") {
    return null
  }

  return <GoogleAnalytics gaId={gaId} />
}
