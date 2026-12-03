'use client'

import React, { Suspense, lazy } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  style?: React.CSSProperties
}

export function SplineScene({ scene, className, style }: SplineSceneProps) {
  return (
    <Suspense 
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
        </div>
      }
    >
      <div className={`w-full h-full relative ${className || ''}`} style={style}>
        <Spline
          scene={scene}
          className="w-full h-full"
        />
      </div>
    </Suspense>
  )
}
