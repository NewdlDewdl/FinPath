/**
 * Toast Notification Provider
 * Wraps Sonner with ARIA live regions and accessibility features
 */
'use client';

import { Toaster } from 'sonner';
import { useEffect } from 'react';

interface ToastProviderProps {
  children: React.ReactNode;
}

/**
 * Toast Provider with WCAG AAA compliance
 *
 * Features:
 * - ARIA live regions for screen reader announcements
 * - Keyboard dismissible (ESC key)
 * - High contrast visual design
 * - Respects prefers-reduced-motion
 * - Position customizable
 *
 * Usage:
 * ```tsx
 * <ToastProvider>
 *   <App />
 * </ToastProvider>
 * ```
 *
 * Then anywhere in your app:
 * ```tsx
 * import { toast } from 'sonner';
 *
 * toast.success('Profile updated!');
 * toast.error('Failed to save changes');
 * toast.info('Tip: Enable dark mode for better viewing');
 * toast.warning('This action cannot be undone');
 * ```
 */
export function ToastProvider({ children }: ToastProviderProps) {
  // Check for reduced motion preference
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Reduced motion styles are handled by Sonner's built-in support
      document.documentElement.classList.add('reduce-motion');
    }
  }, []);

  return (
    <>
      {children}
      <Toaster
        position="top-right"
        expand={true}
        richColors
        closeButton
        duration={4000}
        theme="system"
        toastOptions={{
          classNames: {
            toast: 'group toast',
            title: 'font-semibold',
            description: 'text-sm opacity-90',
            actionButton: 'bg-primary text-primary-foreground hover:bg-primary/90',
            cancelButton: 'bg-muted text-muted-foreground hover:bg-muted/80',
            closeButton: 'bg-background border border-border hover:bg-muted',
            error: 'border-2 border-red-500 dark:border-red-400',
            success: 'border-2 border-green-500 dark:border-green-400',
            warning: 'border-2 border-yellow-500 dark:border-yellow-400',
            info: 'border-2 border-blue-500 dark:border-blue-400',
          },
          style: {
            // AAA contrast ratios
            background: 'hsl(var(--background))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
    </>
  );
}
