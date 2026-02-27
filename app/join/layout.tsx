import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Rejoindre une Room | Carta',
  description: 'Rejoignez votre amis dans Carta avec un lien d\'invitation unique',
}

export default function JoinLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
