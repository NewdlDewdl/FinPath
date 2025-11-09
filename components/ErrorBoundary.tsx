/**
 * Error Boundary Component
 * Catches React errors and displays beautiful fallback UI
 * Implements WCAG AAA compliant error messaging
 */
'use client';

import React, { Component, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  level?: 'page' | 'section' | 'component';
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

/**
 * Error Boundary Component
 *
 * Usage:
 * ```tsx
 * <ErrorBoundary level="section">
 *   <YourComponent />
 * </ErrorBoundary>
 * ```
 *
 * Accessibility:
 * - ARIA live region announces errors to screen readers
 * - High contrast error indicators
 * - Keyboard accessible recovery actions
 * - Clear, actionable error messages
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.setState({
      errorInfo,
    });

    // Log to console for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // In production, send to error tracking service (e.g., Sentry)
    if (process.env.NODE_ENV === 'production') {
      // TODO: Send to error tracking
      // Sentry.captureException(error, { contexts: { react: { componentStack: errorInfo.componentStack } } });
    }
  }

  handleReset = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = (): void => {
    window.location.reload();
  };

  handleGoHome = (): void => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI based on error level
      return this.renderDefaultFallback();
    }

    return this.props.children;
  }

  renderDefaultFallback() {
    const { level = 'component' } = this.props;
    const { error, errorInfo } = this.state;

    // Component-level error (minimal UI)
    if (level === 'component') {
      return (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1">
              <h3 className="font-semibold text-red-900 dark:text-red-100">
                Something went wrong
              </h3>
              <p className="mt-1 text-sm text-red-800 dark:text-red-200">
                This component encountered an error. Try refreshing the page.
              </p>
              {process.env.NODE_ENV === 'development' && error && (
                <pre className="mt-2 p-2 bg-red-100 dark:bg-red-900 rounded text-xs overflow-auto max-h-32">
                  {error.toString()}
                </pre>
              )}
              <div className="mt-3 flex gap-2">
                <Button
                  onClick={this.handleReset}
                  size="sm"
                  variant="outline"
                  className="border-red-300 hover:bg-red-100 dark:border-red-700 dark:hover:bg-red-900"
                  aria-label="Retry loading this component"
                >
                  <RefreshCw className="w-4 h-4 mr-1" aria-hidden="true" />
                  Retry
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      );
    }

    // Section-level error (medium UI)
    if (level === 'section') {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center justify-center min-h-[300px] p-8"
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
        >
          <Card className="max-w-md w-full p-6 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 dark:bg-red-900 mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600 dark:text-red-400" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-red-900 dark:text-red-100 mb-2">
                Section Error
              </h2>
              <p className="text-red-800 dark:text-red-200 mb-4">
                This section encountered an error and couldn't load properly.
              </p>
              {process.env.NODE_ENV === 'development' && error && (
                <details className="text-left mb-4">
                  <summary className="cursor-pointer text-sm font-medium text-red-700 dark:text-red-300 mb-2">
                    Error Details
                  </summary>
                  <pre className="p-3 bg-red-100 dark:bg-red-900 rounded text-xs overflow-auto max-h-48">
                    {error.toString()}
                    {errorInfo?.componentStack}
                  </pre>
                </details>
              )}
              <div className="flex gap-3 justify-center">
                <Button
                  onClick={this.handleReset}
                  variant="default"
                  aria-label="Retry loading this section"
                >
                  <RefreshCw className="w-4 h-4 mr-2" aria-hidden="true" />
                  Try Again
                </Button>
                <Button
                  onClick={this.handleReload}
                  variant="outline"
                  aria-label="Reload the entire page"
                >
                  Reload Page
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      );
    }

    // Page-level error (full UI)
    return (
      <div
        className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full"
        >
          <Card className="p-8 border-red-200 dark:border-red-800 bg-white dark:bg-gray-950">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 dark:bg-red-900 mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" aria-hidden="true" />
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                Oops! Something went wrong
              </h1>

              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
                We encountered an unexpected error. Don't worry, your data is safe.
              </p>

              {process.env.NODE_ENV === 'development' && error && (
                <details className="text-left mb-6 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg">
                  <summary className="cursor-pointer font-medium text-gray-900 dark:text-gray-100 mb-2 flex items-center gap-2">
                    <Bug className="w-4 h-4" aria-hidden="true" />
                    Developer Info (Development Only)
                  </summary>
                  <div className="mt-3 space-y-2">
                    <div>
                      <strong className="text-sm text-gray-700 dark:text-gray-300">Error:</strong>
                      <pre className="mt-1 p-3 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded text-xs overflow-auto">
                        {error.toString()}
                      </pre>
                    </div>
                    {errorInfo?.componentStack && (
                      <div>
                        <strong className="text-sm text-gray-700 dark:text-gray-300">Component Stack:</strong>
                        <pre className="mt-1 p-3 bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded text-xs overflow-auto max-h-64">
                          {errorInfo.componentStack}
                        </pre>
                      </div>
                    )}
                  </div>
                </details>
              )}

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  onClick={this.handleReset}
                  size="lg"
                  className="w-full sm:w-auto"
                  aria-label="Try to recover from the error"
                >
                  <RefreshCw className="w-5 h-5 mr-2" aria-hidden="true" />
                  Try Again
                </Button>
                <Button
                  onClick={this.handleReload}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  aria-label="Reload the page to start fresh"
                >
                  <RefreshCw className="w-5 h-5 mr-2" aria-hidden="true" />
                  Reload Page
                </Button>
                <Button
                  onClick={this.handleGoHome}
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                  aria-label="Go back to the home page"
                >
                  <Home className="w-5 h-5 mr-2" aria-hidden="true" />
                  Go Home
                </Button>
              </div>

              <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">
                If this problem persists, please contact support or try clearing your browser cache.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }
}
