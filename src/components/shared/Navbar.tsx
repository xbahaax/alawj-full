'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTheme } from '@/context/themeContext'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const { isDark } = useTheme()
    
    return (
        <>
            <div dir='rtl' className='z-50 py-4 sm:py-6 fixed top-0 w-full flex bg-back items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-20'>
                {/* Logo/Brand Section */}
                <div className="w-full lg:w-1/3 flex items-center justify-start">
                    <div className={`w-25 h-auto 2xl:w-32 2xl:h-20 flex items-center justify-center ${isDark ? "bg-transparent" : "bg-gradient-to-br from-teal-50 to-teal-100"} rounded-xl `}>
                        <div className="text-center">
                            <Image src="/logo.png" alt="logo" width={100} height={80} />
                        </div>
                    </div>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex w-full lg:w-1/3 items-center justify-center text-lg 2xl:text-2xl gap-6">
                    <Link href="/" className="hover:text-[#38A3A5] transition-colors duration-200">الرئيسية</Link>
                    <Link href="/about" className="hover:text-[#38A3A5] transition-colors duration-200">من نحن</Link>
                    <Link href="/services" className="hover:text-[#38A3A5] transition-colors duration-200">الخدمات</Link>
                    <Link href="/contact" className="hover:text-[#38A3A5] transition-colors duration-200">التواصل</Link>
                </div>

                {/* Desktop Login Button */}
                <div className="hidden lg:flex w-full lg:w-1/3 items-center justify-end">
                    <Link href="/login" className='px-6 2xl:px-8 py-3 2xl:py-4 rounded-2xl text-center bg-[#38A3A5] font-semibold text-white text-lg 2xl:text-xl hover:bg-[#2d8285] transition-colors duration-200'>
                        تسجيل الدخول
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="lg:hidden flex items-center">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 text-2xl focus:outline-none transform transition-transform duration-300 hover:scale-110"
                    >
                        <span className={`inline-block transition-transform duration-300 ${isMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
                            {isMenuOpen ? '✕' : '☰'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div dir='rtl' className="lg:hidden fixed inset-0 z-40 bg-back pt-20">
                    <div className="flex flex-col items-center justify-start py-8 px-6 space-y-8">
                        <Link
                            href="/"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl hover:text-[#38A3A5] transition-colors duration-200"
                        >
                            الرئيسية
                        </Link>
                        <Link
                            href="/about"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl hover:text-[#38A3A5] transition-colors duration-200"
                        >
                            من نحن
                        </Link>
                        <Link
                            href="/services"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl hover:text-[#38A3A5] transition-colors duration-200"
                        >
                            الخدمات
                        </Link>
                        <Link
                            href="/contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="text-2xl hover:text-[#38A3A5] transition-colors duration-200"
                        >
                            التواصل
                        </Link>
                        <Link
                            href="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className='px-8 py-4 rounded-2xl text-center bg-[#38A3A5] font-semibold text-white text-xl hover:bg-[#2d8285] transition-colors duration-200 mt-4'
                        >
                            تسجيل الدخول
                        </Link>
                    </div>
                </div>
            )}
        </>
    )
}

export default Navbar
