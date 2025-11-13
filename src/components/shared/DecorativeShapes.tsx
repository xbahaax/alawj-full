'use client'

import React from 'react'
import { useTheme } from '@/context/themeContext'
import { Circle, Hexagon, Square, Triangle } from 'lucide-react'

const DecorativeShapes = () => {
  const { isDark } = useTheme()
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <Circle
        className={`absolute -top-8 -right-8 w-32 h-32 opacity-10 ${
          isDark ? 'text-teal-400' : 'text-teal-300'
        }`} 
        fill="currentColor"
      />
      
      <Triangle 
        className={`absolute -bottom-6 -left-6 w-24 h-24 opacity-10 ${
          isDark ? 'text-blue-400' : 'text-blue-300'
        }`} 
        fill="currentColor"
      />
      
      <Hexagon 
        className={`absolute top-1/2 left-1/4 w-16 h-16 opacity-5 ${
          isDark ? 'text-purple-400' : 'text-purple-300'
        }`} 
        fill="currentColor"
      />
      
      <Square 
        className={`absolute top-1/4 right-1/3 w-12 h-12 opacity-8 ${
          isDark ? 'text-green-400' : 'text-green-300'
        }`} 
        fill="currentColor"
      />
    </div>
  )
}

export default DecorativeShapes
