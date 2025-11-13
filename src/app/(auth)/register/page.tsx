'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { FaFacebook, FaApple, FaGoogle } from "react-icons/fa"
import { useTheme } from '@/context/themeContext'
import { authAPI } from '@/lib/api'
import Image from 'next/image'

const ShiftComponent = ({ isAdmin, setIsAdmin }: { isAdmin: boolean; setIsAdmin: (value: boolean) => void }) => {
  const { isDark } = useTheme()
  
  return (
    <div dir='rtl' className={`w-full border-b-2 border-[#38A3A5] flex items-center`}>
      <div 
        onClick={() => setIsAdmin(false)} 
        className={`w-full rounded-t-2xl text-xl 2xl:text-2xl ${
          !isAdmin ? 'text-[#38A3A5] bg-[#ABE4E0]' : isDark ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'
        } items-center p-3 justify-center cursor-pointer transition-all duration-300 ${!isAdmin ? 'transform scale-105' : ''}`}
      >
        <h1 className='w-full text-center'>مستخدم</h1>
      </div>
      <div 
        onClick={() => setIsAdmin(true)} 
        className={`w-full rounded-t-2xl text-xl 2xl:text-2xl ${
          isAdmin ? 'text-[#38A3A5] bg-[#ABE4E0]' : isDark ? 'text-white hover:bg-gray-700' : 'text-black hover:bg-gray-100'
        } flex items-center p-3 justify-center cursor-pointer transition-all duration-300 ${isAdmin ? 'transform scale-105' : ''}`}
      >
        <h1 className='w-full text-center'>مشرف</h1>
      </div>
    </div>
  )
}

export default function Register() {
  const { isDark } = useTheme()
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    secretCode: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // Register user
      const fullName = `${formData.firstName} ${formData.lastName}`
      await authAPI.register({
        name: fullName,
        email: formData.email,
        password: formData.password,
        role: isAdmin ? 'ADMIN' : 'STUDENT'
      })

      // Auto-login after registration
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      })

      if (result?.error) {
        setError('تم التسجيل ولكن فشل تسجيل الدخول التلقائي')
        router.push('/login')
        return
      }

      router.push('/student')
      router.refresh()
    } catch (error: any) {
      console.error('Registration error:', error)
      setError(error.message || 'حدث خطأ أثناء التسجيل')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`Signing up with ${provider}`)
  }

  return (
    <div dir='rtl' className={`w-full min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-cover bg-[url("/Login.png")]'
    } flex flex-col lg:flex-row items-start justify-center p-4 sm:p-6 lg:p-8 xl:py-10 xl:px-15 2xl:px-30`}>
      
      {/* Form Section */}
      <div className={`w-full flex flex-col gap-6 justify-center h-full items-start p-4 sm:p-6 lg:p-8 lg:pl-16 rounded-2xl transition-all duration-300 ${
        isDark ? 'bg-gray-800/90 backdrop-blur-sm' : 'backdrop-blur-sm'
      }`}>
        <h1 className={`text-3xl sm:text-4xl lg:text-5xl w-full font-semibold text-center lg:text-right ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          إنشاء حساب
        </h1>
        
        <p className={`w-full text-lg sm:text-xl lg:text-2xl text-center lg:text-right ${
          isDark ? 'text-gray-300' : 'text-gray-500'
        }`}>
          التسجيل لحضور الأوّل وإدارة رحلة التعليم
        </p>
        
        <div className="w-full">
          <ShiftComponent isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        </div>
        
        <form onSubmit={handleSubmit} className='w-full space-y-6'>
          {/* Name Row */}
          <div className='flex flex-col sm:flex-row gap-4'>
            <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              الاسم
              <input
                type="text"
                name="firstName"
                placeholder="ادخل الاسم"
                value={formData.firstName}
                onChange={handleInputChange}
                required
                className={`px-4 py-3 text-base sm:text-lg rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                  isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border border-gray-300 text-black'
                }`}
              />
            </label>
            <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              اللقب
              <input
                type="text"
                name="lastName"
                placeholder="ادخل اللقب"
                value={formData.lastName}
                onChange={handleInputChange}
                required
                className={`px-4 py-3 text-base sm:text-lg rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                  isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border border-gray-300 text-black'
                }`}
              />
            </label>
          </div>

          <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
            isDark ? 'text-white' : 'text-black'
          }`}>
            البريد الإلكتروني
            <input
              type="email"
              name="email"
              placeholder="ادخل بريدك الإلكتروني"
              value={formData.email}
              onChange={handleInputChange}
              required
              className={`px-4 py-3 text-base sm:text-lg rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border border-gray-300 text-black'
              }`}
            />
          </label>

          <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
            isDark ? 'text-white' : 'text-black'
          }`}>
            كلمة المرور
            <input
              type="password"
              name="password"
              placeholder="ادخل كلمة المرور"
              value={formData.password}
              onChange={handleInputChange}
              required
              className={`px-4 py-3 text-base sm:text-lg rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border border-gray-300 text-black'
              }`}
            />
          </label>
          
          {isAdmin && (
            <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
              isDark ? 'text-white' : 'text-black'
            }`}>
              الرمز السري
              <input
                type="password"
                name="secretCode"
                placeholder="أدخل الرمز السري"
                value={formData.secretCode}
                onChange={handleInputChange}
                required={isAdmin}
                className={`px-4 py-3 text-base sm:text-lg rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                  isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border border-gray-300 text-black'
                }`}
              />
            </label>
          )}

          <button 
            type="submit"
            disabled={loading}
            className='px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-center bg-[#38A3A5] font-semibold text-white text-lg w-full transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:bg-[#2d8285] active:scale-95 disabled:opacity-50'
          >
            {loading ? 'جاري التسجيل...' : 'تسجيل'}
          </button>
        </form>

        <div>
          <p className={`text-center ${isDark ? 'text-gray-300' : 'text-black'}`}>
            لديك حساب بالفعل ؟ 
            <Link href="/login" className='text-[#38A3A5] cursor-pointer hover:text-[#2d8285] transition-colors duration-300 hover:underline mr-2'>
              تسجيل الدخول
            </Link>
          </p>
        </div>

        <div className='w-full flex items-center justify-center gap-2 sm:gap-4'>
          <hr className={`w-full ${isDark ? 'border-gray-600' : 'border-gray-300'}`} />
          <h1 className={`text-lg sm:text-xl whitespace-nowrap px-2 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>أو تسجيل بواسطة</h1>
          <hr className={`w-full ${isDark ? 'border-gray-600' : 'border-gray-300'}`} />
        </div>
        
        <div className="w-full flex justify-center gap-4">
          {[
            { icon: <FaFacebook className="text-blue-600" />, provider: "facebook" },
            { icon: <FaGoogle className="text-red-600" />, provider: "google" },
            { icon: <FaApple className={isDark ? "text-white" : "text-black"} />, provider: "apple" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleSocialLogin(item.provider)}
              className={`flex items-center justify-center gap-2 w-full px-5 py-4 text-xl rounded-md font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 ${
                isDark ? 'border-2 border-gray-600 bg-gray-700 text-white hover:bg-[#38A3A5] hover:border-[#38A3A5]' : 'border border-[#38A3A5] bg-white text-black hover:bg-[#38A3A5] hover:text-white'
              }`}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full 2xl:w-3/4 flex justify-center px-4 sm:px-6 lg:px-8">
        <div className={`w-full max-w-md lg:max-w-7xl rounded-xl flex items-start justify-center px-4 sm:px-6 lg:p-8 transition-all duration-300 hover:scale-105 ${
          isDark ? 'bg-gray-700' : 'bg-[#ABE4E0]'
        }`}>
          <Image
            src="/c.png"
            alt="Signup illustration"
            width={600}
            height={600}
            className='w-full h-auto object-cover'
            priority
          />
        </div>
      </div>
    </div>
  )
}
