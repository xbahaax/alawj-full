'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from '@/context/themeContext'
import { useUser } from '@/context/userContext'
import DecorativeShapes from './DecorativeShapes'
import { Search, User } from 'lucide-react'
import { IoIosFlash } from "react-icons/io"
import { PiStarFourFill } from "react-icons/pi"
import { FaMoon, FaSun } from 'react-icons/fa'

const Header = () => {
  const { isDark, toggleTheme } = useTheme()
  const { user } = useUser()

  return (
    <header dir='rtl' className={`transition-colors duration-300 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border-b px-10 py-6 2xl:px-16 2xl:py-8 relative`}>
      <DecorativeShapes />
      <div className="flex w-full items-center justify-between relative z-10">
        <div className="flex items-center justify-start w-full">
          <div className="relative w-1/2">
            <Search className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-gray-500'
              }`} size={18} />
            <input
              type="text"
              placeholder="بحث"
              className={`w-full pl-4 pr-10 py-2 rounded-lg border transition-colors duration-300 ${isDark
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                : 'bg-gray-50 border-gray-300 text-gray-900'
                } focus:outline-none focus:ring-2 focus:ring-teal-500`}
            />
          </div>
        </div>

        <div className="flex w-full justify-end gap-4 items-center">
          <div className='relative flex items-center justify-end'>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
            </button>
          </div>
          <div className="flex justify-end items-center gap-3">
            <div className={`text-right gap-3 flex items-center justify-center ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              {user && typeof user !== 'boolean' && user.points && (
                <p className='flex p-1 items-center'> 
                  <span className="font-bold">{user.points}</span> 
                  <PiStarFourFill className="flex font-bold text-black mx-1" />
                </p>
              )}
              {user && typeof user !== 'boolean' && user.streaks && (
                <p className="flex p-1 items-center">
                  <span className="font-bold">{user.streaks.currentStreak}</span>
                  <IoIosFlash className="flex font-bold text-yellow-400 mx-1" />
                </p>
              )}
            </div>
            <Link className="shrink-0" href={user ? "/profile" : "/login"}>
              {user && typeof user !== 'boolean' && user.profileImage ? (
                <Image
                  src={user.profileImage}
                  alt="Profile"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-teal-500"
                />
              ) : (
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center">
                  <User className="text-white" size={20} />
                </div>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
