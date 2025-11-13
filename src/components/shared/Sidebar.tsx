'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from '@/context/themeContext'
import { HelpCircle, LogOut } from 'lucide-react'

interface MenuItem {
  link: string
  icon: React.ReactElement
  label: string
}

interface SidebarProps {
  menuItems: MenuItem[]
  role: 'teacher' | 'student' | 'admin' | 'super-admin'
}

const Sidebar = ({ menuItems, role }: SidebarProps) => {
  const { isDark } = useTheme()
  const pathname = usePathname()
  
  const first_link =
    role === 'teacher'
      ? '/teacher-home'
      : role === 'student'
      ? '/student-home'
      : role === 'super-admin'
      ? '/super-admin'
      : '/admin'

  // Find the first menu item whose link matches the current URL
  const firstActiveIndex = menuItems.findIndex((item) => {
    if (item.link === '/') {
      return pathname === first_link || pathname === `${first_link}/`
    }
    return pathname.startsWith(`${first_link}${item.link}`)
  })

  return (
    <div
      className={`w-20 sm:w-24 md:w-40 lg:w-48 xl:w-56 2xl:w-64 min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border-l flex flex-col relative`}
    >
      {/* Logo and Navigation Section - Fixed at top */}
      <div className="shrink-0">
        {/* Logo Section */}
        <div className="py-4 px-2 md:px-4">
          <div className="flex items-center justify-center">
            <div
              className={`w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-18 lg:w-28 lg:h-20 xl:w-32 xl:h-24 flex items-center justify-center ${
                isDark ? 'bg-transparent' : 'bg-gradient-to-br from-teal-50 to-teal-100'
              } rounded-xl`}
            >
              <div className="text-center relative w-full h-full">
                <Image 
                  src="/logo.png" 
                  alt="logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="px-2 md:px-4 pb-4">
          <div dir="rtl" className="space-y-1 md:space-y-2">
            {menuItems.map((item, index) => {
              const isActive = index === firstActiveIndex && firstActiveIndex !== -1
              return (
                <Link
                  key={index}
                  href={`${first_link}${item.link}`}
                  className={`w-full flex items-center gap-2 md:gap-3 px-2 md:px-4 py-2 md:py-3 rounded-lg text-right transition-all duration-200 text-sm md:text-base lg:text-lg ${
                    isActive
                      ? 'bg-[#38A3A5] text-white shadow-md'
                      : isDark
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="shrink-0">
                    {React.cloneElement(item.icon as any, { 
                      size: 20
                    })}
                  </span>
                  <span className="hidden sm:block truncate">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>

      {/* Spacer to push bottom section down */}
      <div className="grow"></div>

      {/* Bottom Section - Support and Logout */}
      <div className="shrink-0 border-t border-gray-200 dark:border-gray-700">
        <nav className="p-2 md:p-4">
          <div className="space-y-1 md:space-y-2">
            {role !== 'admin' && (
              <Link
                dir="rtl"
                href={`${first_link}/support`}
                className={`w-full flex items-center gap-2 md:gap-3 px-2 md:px-4 py-2 md:py-3 rounded-lg text-right transition-all duration-200 text-sm md:text-base ${
                  pathname.startsWith(`${first_link}/support`)
                    ? 'bg-[#38A3A5] text-white shadow-md'
                    : isDark
                    ? 'text-gray-300 hover:bg-gray-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span className="shrink-0">
                  <HelpCircle size={20} />
                </span>
                <span className="hidden sm:block truncate">المساعدة والدعم</span>
              </Link>
            )}
            <button
              dir="rtl"
              className={`w-full flex items-center gap-2 md:gap-3 px-2 md:px-4 py-2 md:py-3 rounded-lg text-right transition-all duration-200 text-sm md:text-base ${
                isDark
                  ? 'text-[#C9184A] hover:bg-gray-700'
                  : 'text-[#C9184A] hover:bg-gray-100'
              }`}
            >
              <span className="shrink-0">
                <LogOut size={20} />
              </span>
              <span className="hidden sm:block truncate">تسجيل الخروج</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default Sidebar
