import { notFound, redirect } from 'next/navigation'
import type { Metadata } from 'next'
import registry from '@/presentations/registry'
import ClientPage from './ClientPage'

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return Object.keys(registry).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const config = registry[slug]
  if (!config) return {}
  return {
    title: config.title,
    description: config.description,
  }
}

export default async function PresentationPage({ params }: Props) {
  const { slug } = await params
  const config = registry[slug]

  if (!config) {
    redirect('/?error=invalid-link')
  }

  return <ClientPage slug={slug} />
}
