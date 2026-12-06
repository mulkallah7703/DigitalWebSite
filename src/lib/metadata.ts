import type { Metadata } from 'next'

/**
 * Get store name based on language
 * This is a server-side helper for metadata generation
 * For client components, use useLanguage() hook instead
 */
export async function getStoreName(language: 'en' | 'ar' = 'en'): Promise<string> {
  const translations: Record<'en' | 'ar', string> = {
    en: 'Alsadi Store',
    ar: 'متجر السعدي',
  }
  return translations[language] || translations.en
}

/**
 * Generate base metadata with multilingual store name
 * Use this in generateMetadata functions for pages
 */
export async function generateBaseMetadata(language: 'en' | 'ar' = 'en'): Promise<Metadata> {
  const siteName = language === 'ar' ? 'ملك الله السعدي' : 'Mulk Allah Al-Sadi'
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.alsadidigital.com'
  const description = language === 'ar'
    ? 'الموقع الشخصي لملك الله السعدي: البورتفوليو، والمتجر الرقمي، ومدونة عن الذكاء الاصطناعي والإنتاجية.'
    : 'The personal site of Mulk Allah Al-Sadi: portfolio, digital store, and a blog about AI and productivity.'

  return {
    metadataBase: new URL(appUrl),
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    description,
    authors: [{ name: 'Mulk Allah Al-Sadi' }],
    creator: 'Mulk Allah Al-Sadi',
    openGraph: {
      type: 'website',
      locale: language === 'ar' ? 'ar_SA' : 'en_US',
      url: appUrl,
      siteName,
      title: siteName,
      description,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: siteName,
      description,
      images: ['/og-image.png'],
    },
  }
}
