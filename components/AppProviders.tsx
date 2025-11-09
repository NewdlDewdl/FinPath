/**
 * App Providers Wrapper
 * Combines all context providers and global components
 * Single import for clean app setup
 */
'use client';

import { ReactNode } from 'react';
import { RoadmapProvider } from '@/lib/contexts/RoadmapContext';
import { TaskCompletionProvider } from '@/lib/contexts/TaskCompletionContext';
import { ToastProvider } from './ToastProvider';
import { ErrorBoundary } from './ErrorBoundary';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * AppProviders Component
 *
 * Wraps the entire app with all necessary providers:
 * - RoadmapProvider: Roadmap and profile state management
 * - TaskCompletionProvider: Task tracking, pinning, celebrations
 * - ToastProvider: Toast notifications with ARIA support
 * - ErrorBoundary: Top-level error handling
 *
 * Usage in app/layout.tsx:
 * ```tsx
 * import { AppProviders } from '@/components/AppProviders';
 *
 * export default function RootLayout({ children }: { children: React.ReactNode }) {
 *   return (
 *     <html lang="en">
 *       <body>
 *         <AppProviders>
 *           {children}
 *         </AppProviders>
 *       </body>
 *     </html>
 *   );
 * }
 * ```
 */
export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ErrorBoundary level="page">
      <RoadmapProvider>
        <TaskCompletionProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </TaskCompletionProvider>
      </RoadmapProvider>
    </ErrorBoundary>
  );
}
