'use client'

import React from 'react'
import { useTheme } from '@/context/themeContext'
import DecorativeShapes from './DecorativeShapes'
import { Loader2 } from 'lucide-react'

const LoadingSpinner = () => {
  const { isDark } = useTheme()
  
  return (
    <div className={`min-h-screen flex items-center justify-center relative ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <DecorativeShapes />
      <div className="text-center z-10">
        <Loader2 className="animate-spin text-4xl text-teal-500 mb-4 mx-auto w-12 h-12" />
        <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          جاري تحميل بياناتك...
        </p>
      </div>
    </div>
  )
}

export default LoadingSpinner
