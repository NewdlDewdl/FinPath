/**
 * Loading Skeleton Components
 * Beautiful, accessible loading states that respect reduced motion
 */
'use client';

import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { prefersReducedMotion } from '@/lib/constants/animations';

/**
 * Generic skeleton with shimmer animation
 */
export function LoadingShimmer({ className = '' }: { className?: string }) {
  const reduced = prefersReducedMotion();

  return (
    <Skeleton
      className={className}
      style={{
        animation: reduced ? 'none' : undefined,
      }}
    />
  );
}

/**
 * Dashboard loading skeleton
 * Matches the layout of the actual dashboard
 */
export function DashboardSkeleton() {
  const reduced = prefersReducedMotion();

  return (
    <div className="space-y-6" role="status" aria-label="Loading dashboard">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>

      {/* Visual timeline skeleton */}
      <Card className="p-6">
        <Skeleton className="h-6 w-40 mb-4" />
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex-shrink-0 space-y-2">
              <Skeleton className="h-16 w-16 rounded-full" />
              <Skeleton className="h-3 w-20" />
            </div>
          ))}
        </div>
      </Card>

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-3 w-full" />
          </Card>
        ))}
      </div>

      {/* Detailed timeline skeleton */}
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-full max-w-md" />
              </div>
              <Skeleton className="h-8 w-24" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-full max-w-lg" />
              <Skeleton className="h-4 w-full max-w-xl" />
            </div>
          </Card>
        ))}
      </div>

      <span className="sr-only">Loading your financial roadmap...</span>
    </div>
  );
}

/**
 * Comparison loading skeleton
 */
export function ComparisonSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading comparison">
      <Skeleton className="h-8 w-96 mx-auto" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-6 space-y-4">
            <div className="flex items-start justify-between">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-6 w-24" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>

            <div className="pt-4 border-t space-y-3">
              <Skeleton className="h-4 w-20" />
              <div className="space-y-2">
                {[1, 2, 3].map((j) => (
                  <Skeleton key={j} className="h-3 w-full" />
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <span className="sr-only">Generating AI-powered comparison...</span>
    </div>
  );
}

/**
 * Timeline loading skeleton
 */
export function TimelineSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading timeline">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <Skeleton className="h-12 w-12 rounded-full flex-shrink-0" />
            {i < 4 && <Skeleton className="h-full w-0.5 mt-2" />}
          </div>

          <Card className="flex-1 p-4 space-y-3">
            <div className="flex items-start justify-between">
              <Skeleton className="h-6 w-48" />
              <Skeleton className="h-6 w-20" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />

            <div className="flex gap-2 pt-2">
              <Skeleton className="h-8 w-24" />
              <Skeleton className="h-8 w-24" />
            </div>
          </Card>
        </div>
      ))}

      <span className="sr-only">Loading milestone timeline...</span>
    </div>
  );
}

/**
 * Profile editor skeleton
 */
export function ProfileEditorSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading profile editor">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-full" />
          </div>
        ))}
      </div>

      <div className="flex gap-3 justify-end">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 w-32" />
      </div>

      <span className="sr-only">Loading profile form...</span>
    </div>
  );
}

/**
 * Card grid skeleton (for insights, tips, etc)
 */
export function CardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      role="status"
      aria-label="Loading content"
    >
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} className="p-4 space-y-3">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </Card>
      ))}

      <span className="sr-only">Loading cards...</span>
    </div>
  );
}

/**
 * Simple spinner for inline loading states
 */
export function Spinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const reduced = prefersReducedMotion();

  return (
    <motion.div
      className={`${sizeClasses[size]} ${className}`}
      animate={reduced ? {} : { rotate: 360 }}
      transition={reduced ? {} : { duration: 1, repeat: Infinity, ease: 'linear' }}
      role="status"
      aria-label="Loading"
    >
      <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <span className="sr-only">Loading...</span>
    </motion.div>
  );
}
