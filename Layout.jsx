import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import Navbar from '../navigation/Navbar'
import AuthModal from '../navigation/AuthModal'
import Footer from './Footer'
import PageTransition from '../animations/PageTransition'
import PageLoader from '../common/PageLoader'
import ErrorBoundary from '../common/ErrorBoundary'
import Toaster from '../common/Toaster'
import { useApp } from '../../context/AppContext'
import { useSmoothScroll } from '../../animations/useSmoothScroll'
import { scrollToTop } from '../../animations/lenis'

export default function Layout() {
  const { reduceMotion, state } = useApp()
  const location = useLocation()
  const outlet = useOutlet()
  useSmoothScroll(reduceMotion)

  const m = state.settings.motion
  const motionMode = m === 'on' ? 'always' : m === 'off' ? 'never' : 'user'

  return (
    <MotionConfig reducedMotion={motionMode}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="min-h-screen">
        <ErrorBoundary key={location.pathname}>
          <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
            <PageTransition key={location.pathname}>
              <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
            </PageTransition>
          </AnimatePresence>
        </ErrorBoundary>
      </main>
      <Footer />
      <AuthModal />
      <Toaster />
    </MotionConfig>
  )
}
