import { Component } from 'react'
import { TriangleAlert, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Page crashed:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full text-center bg-white rounded-2xl border border-stone-100 shadow-card p-8">
            <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
              <TriangleAlert className="w-7 h-7" />
            </div>
            <h1 className="font-bold text-stone-800 text-lg">Something went wrong</h1>
            <p className="text-sm text-stone-500 mt-2">
              This page hit an unexpected error. Your data is safe — try reloading.
            </p>
            <p className="text-xs text-red-500/80 bg-red-50 rounded-lg px-3 py-2 mt-4 break-words">
              {String(this.state.error?.message || this.state.error)}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 bg-agri-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-agri-500 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}