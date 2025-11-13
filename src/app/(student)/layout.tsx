'use client'

import React from 'react'
import { useTheme } from '@/context/themeContext'
import Sidebar from '@/components/shared/Sidebar'
import Header from '@/components/shared/Header'
import DecorativeShapes from '@/components/shared/DecorativeShapes'
import { Book, BookOpen, ClipboardList, Globe, Home } from 'lucide-react'

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isDark } = useTheme()
  
  const menuItems = [
    { link: "/", icon: <Home size={20} />, label: "الرئيسية" },
    { link: "/courses", icon: <BookOpen size={20} />, label: "الدروس" },
    { link: "/blog", icon: <Globe size={20} />, label: "المجتمع" },
    { link: "/articles", icon: <ClipboardList size={20} />, label: "المقالات" },
  ]

  return (
    <div
      className={`h-screen overflow-hidden pb-0 transition-colors duration-300 ${
        isDark ? 'bg-gray-900' : 'bg-[#F7F7F7]'
      }`}
    >
      <DecorativeShapes />
      <div className="flex flex-row-reverse h-full">
        <Sidebar role="student" menuItems={menuItems} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
