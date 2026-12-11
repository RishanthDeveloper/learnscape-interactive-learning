import Button from '../components/common/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="container-x grid min-h-[80vh] place-items-center pt-24 text-center">
      <div className="flex flex-col items-center gap-5">
        <span className="eyebrow">Error 404</span>
        <h1 className="text-5xl font-semibold md:text-7xl">Lost in space.</h1>
        <p className="max-w-md text-muted">That page doesn't exist in the LearnScape universe, but plenty of others do.</p>
        <Button to="/explore" size="lg">Explore courses</Button>
      </div>
    </section>
  )
}
