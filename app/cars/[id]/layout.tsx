export function generateStaticParams() {
  const total = 25
  return Array.from({ length: total }, (_, i) => ({ id: String(i + 1) }))
}

export default function CarsIdLayout({ children }: { children: React.ReactNode }) {
  return children
}
