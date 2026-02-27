import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité | Carta',
  description: 'Politique de confidentialité de Carta - Le jeu de cartes marocain en duel 1v1',
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
