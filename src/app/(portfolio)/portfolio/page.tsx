import { permanentRedirect } from 'next/navigation'

/** Legacy URL. The portfolio now lives at "/". */
export default function PortfolioAliasPage() {
  permanentRedirect('/')
}
