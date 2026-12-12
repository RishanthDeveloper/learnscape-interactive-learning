export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading page">
      <div className="size-10 animate-spin rounded-full border-2 border-accent/25 border-t-accent" />
    </div>
  )
}
