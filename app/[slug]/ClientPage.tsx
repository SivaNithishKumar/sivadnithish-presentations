'use client'

import registry from '@/presentations/registry'
import PresentationShell from '@/components/PresentationShell'

interface ClientPageProps {
  slug: string
}

export default function ClientPage({ slug }: ClientPageProps) {
  const config = registry[slug]
  if (!config) return null

  return <PresentationShell slides={config.slides} />
}
