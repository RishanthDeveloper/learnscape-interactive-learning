import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidCatch(error, info) { console.error('LearnScape UI error:', error, info) }
  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="container-x grid min-h-[60vh] place-items-center py-32 text-center">
        <div className="card max-w-md p-8">
          <h1 className="mb-2 text-2xl font-semibold">Something went wrong</h1>
          <p className="mb-6 text-muted">This page hit an unexpected error. Reloading usually fixes it.</p>
          <button type="button" className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    )
  }
}
