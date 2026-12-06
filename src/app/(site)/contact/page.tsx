import type { Metadata } from 'next'
import { ContactContent } from '@/components/site/info-pages'

export const metadata: Metadata = {
  title: { absolute: 'تواصل معي | Contact — ملك الله السعدي' },
  description: 'تواصل مع ملك الله السعدي عبر البريد الإلكتروني mulkallah7@gmail.com بخصوص المنتجات أو الخدمات البرمجية أو المدونة.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return <ContactContent />
}
