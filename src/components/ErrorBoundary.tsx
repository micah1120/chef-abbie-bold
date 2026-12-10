import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
}

type State = {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Uncaught error:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="font-heading text-2xl font-semibold">Something went wrong</h1>
          <p className="text-sm text-muted-foreground">
            {this.state.error.message || 'An unexpected error occurred.'}
          </p>
          <button
            type="button"
            className="inline-flex bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground"
            onClick={() => {
              this.setState({ error: null })
              window.location.assign('/')
            }}
          >
            Back to home
          </button>
        </div>
      )
    }

    return this.props.children
  }
}