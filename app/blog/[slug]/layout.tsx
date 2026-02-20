export function generateStaticParams() {
  const slugs = [
    "road-trip-essaouira",
    "professional-reliable-car-rental",
    "automatic-car-rental",
    "manual-car-rental",
    "cheap-car-rental",
    "car-rental-go-rent",
    "scenic-routes-marrakech",
    "car-rental-insurance-morocco",
    "sustainable-car-rental-marrakech",
    "driving-etiquette-morocco",
    "what-to-pack-morocco-road-trip",
    "driving-marrakech-sahara",
  ]
  return slugs.map((slug) => ({ slug }))
}

export default function BlogSlugLayout({ children }: { children: React.ReactNode }) {
  return children
}
