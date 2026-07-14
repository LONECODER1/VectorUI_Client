import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-900 text-white p-6">
            <div className="bg-neutral-800 p-8 rounded-2xl shadow-xl border border-red-500/30 max-w-md w-full text-center space-y-4">
              <h1 className="text-2xl font-bold text-red-400">Something went wrong</h1>
              <p className="text-neutral-400 text-sm">
                We're sorry, an unexpected error occurred.
              </p>
              {this.state.error && (
                <details className="text-left bg-black/40 p-4 rounded text-xs text-red-300 font-mono overflow-auto max-h-40">
                  <summary className="cursor-pointer font-bold mb-1">View Error Details</summary>
                  <p className="font-bold">{this.state.error.message}</p>
                  <pre className="mt-2 whitespace-pre-wrap">{this.state.error.stack}</pre>
                </details>
              )}
              <button 
                onClick={() => window.location.reload()}
                className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
