import type { Metadata } from 'next'
import { AboutContent } from '@/components/site/info-pages'

export const metadata: Metadata = {
  title: { absolute: 'عني | About — ملك الله السعدي' },
  description: 'ملك الله السعدي: طالب هندسة برمجيات ومطوّر full-stack. هذا موقعه الشخصي، وفيه البورتفوليو والمتجر الرقمي ومدونة عن الذكاء الاصطناعي.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return <AboutContent />
}
