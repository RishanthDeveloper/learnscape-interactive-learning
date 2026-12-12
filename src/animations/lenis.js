// Module-level handle so any component (modals, router) can pause or reset smooth scrolling.
let instance = null

export const setLenis = (l) => { instance = l }
export const getLenis = () => instance
export const stopScroll = () => instance?.stop()
export const startScroll = () => instance?.start()
export const scrollToTop = () => {
  if (instance) instance.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
