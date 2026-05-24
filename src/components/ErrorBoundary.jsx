import { Component } from 'react'

// Production-essential: catches React errors and shows fallback UI

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-5">
          <div className="max-w-md text-center">
            <h1 className="text-6xl mb-6">😔</h1>
            <h2 className="text-3xl font-bold mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-8">
              Don't worry, we're on it. Try refreshing the page.
            </p>
            {this.state.error && (
              <pre className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 text-left text-sm text-red-400 mb-6 overflow-auto">
                {this.state.error.toString()}
              </pre>
            )}
            <button
              onClick={this.handleReset}
              className="bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
