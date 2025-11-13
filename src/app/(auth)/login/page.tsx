'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import { FaFacebook, FaApple, FaGoogle } from "react-icons/fa"
import { useTheme } from '@/context/themeContext'
import Image from 'next/image'

const ShiftComponent = ({ isAdmin, setIsAdmin }: { isAdmin: boolean; setIsAdmin: (value: boolean) => void }) => {
  const { isDark } = useTheme()
  
  return (
    <div dir='rtl' className={`w-full border-b-2 border-[#38A3A5] flex items-center ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
      <div 
        onClick={() => setIsAdmin(false)} 
        className={`w-full rounded-t-2xl text-xl 2xl:text-2xl ${
          !isAdmin 
            ? 'text-[#38A3A5] bg-[#ABE4E0]' 
            : isDark 
              ? 'text-gray-200 hover:bg-gray-700' 
              : 'text-black hover:bg-gray-100'
        } items-center p-3 justify-center cursor-pointer transition-all duration-300 ${!isAdmin ? 'transform scale-105' : ''}`}
      >
        <h1 className='w-full text-center'>مستخدم</h1>
      </div>
      <div 
        onClick={() => setIsAdmin(true)} 
        className={`w-full rounded-t-2xl text-xl 2xl:text-2xl ${
          isAdmin 
            ? 'text-[#38A3A5] bg-[#ABE4E0]' 
            : isDark 
              ? 'text-gray-200 hover:bg-gray-700' 
              : 'text-black hover:bg-gray-100'
        } flex items-center p-3 justify-center cursor-pointer transition-all duration-300 ${isAdmin ? 'transform scale-105' : ''}`}
      >
        <h1 className='w-full text-center'>مشرف</h1>
      </div>
    </div>
  )
}

export default function Login() {
  const { isDark } = useTheme()
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [secretCode, setSecretCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة')
        return
      }

      // Redirect based on role - session will be available on next render
      // For now, redirect to student home by default
      router.push('/student')
      router.refresh()
    } catch (error) {
      console.error('Login error:', error)
      setError('حدث خطأ أثناء تسجيل الدخول')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}`)
  }

  return (
    <div dir='rtl' className={`w-full min-h-screen transition-colors duration-500 flex flex-col lg:flex-row items-start justify-center p-4 sm:p-6 lg:p-8 xl:py-10 xl:px-15 2xl:px-30 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-cover bg-[url("/Login.png")]'
    }`}>
      
      {/* Theme Toggle */}
      <button
        onClick={() => {}}
        className="fixed top-4 left-4 z-50 p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all"
      >
        {/* Theme toggle icon */}
      </button>

      {/* Form Section */}
      <div className={`w-full lg:w-1/2 flex flex-col gap-6 justify-center h-full items-start p-4 sm:p-6 lg:p-8 lg:pl-16 rounded-2xl transition-all duration-300 ${
        isDark ? 'bg-gray-800/90 backdrop-blur-sm' : 'backdrop-blur-sm'
      }`}>
        <h1 className={`text-3xl sm:text-4xl lg:text-5xl w-full font-semibold text-center lg:text-right ${
          isDark ? 'text-white' : 'text-black'
        }`}>
          تسجيل الدخول
        </h1>

        <p className={`w-full text-lg 2xl:text-2xl text-center lg:text-right ${
          isDark ? 'text-gray-300' : 'text-gray-500'
        }`}>
          انضم لمجتمع الأوج وابدأ رحلة التعليم
        </p>

        <div className="w-full">
          <ShiftComponent isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
        </div>

        <form onSubmit={handleSubmit} className='w-full space-y-6'>
          <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
            isDark ? 'text-gray-200' : 'text-gray-700'
          }`}>
            البريد الإلكتروني
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="أدخل بريدك الالكتروني"
              className={`px-4 border rounded-md py-3 text-base sm:text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                isDark
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </label>

          <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
            isDark ? 'text-gray-200' : 'text-gray-700'
          }`}>
            كلمة المرور
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="أدخل كلمة المرور"
              className={`px-4 border rounded-md py-3 text-base sm:text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                isDark
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
              }`}
            />
          </label>

          {isAdmin && (
            <label className={`w-full text-lg sm:text-xl flex flex-col gap-3 ${
              isDark ? 'text-gray-200' : 'text-gray-700'
            }`}>
              الرمز السري
              <input
                type="password"
                value={secretCode}
                onChange={(e) => setSecretCode(e.target.value)}
                required={isAdmin}
                placeholder="أدخل الرمز السري"
                className={`px-4 border rounded-md py-3 text-base sm:text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] ${
                  isDark
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
              />
            </label>
          )}

          {error && (
            <div className="w-full p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-center">
              {error}
            </div>
          )}

          <div className="w-full flex flex-col items-center gap-4 sm:gap-6">
            <button 
              type="submit"
              disabled={loading}
              className='px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-center bg-[#38A3A5] font-semibold text-white text-lg w-full transition-all duration-300 hover:shadow-lg transform hover:scale-105 hover:bg-[#2d8285] active:scale-95 disabled:opacity-50'
            >
              {loading ? 'جاري التسجيل...' : 'تسجيل الدخول'}
            </button>
            
            <div className='w-full flex items-center justify-between'>
              <p className={`text-center ${isDark ? 'text-gray-300' : 'text-black'}`}>
                لا تملك حساب ؟
                <Link href="/register" className='text-[#38A3A5] cursor-pointer hover:text-[#2d8285] transition-colors duration-300 hover:underline mr-2'>
                  انشاء حساب
                </Link>
              </p>

              <Link href="/forgot-password" className={`text-center ${
                isDark ? 'text-gray-300' : 'text-gray-400'
              }`}>
                هل نسيت كلمة المرور؟
              </Link>
            </div>
          </div>
        </form>

        <div className='w-full flex items-center justify-center gap-2 sm:gap-4'>
          <hr className={`border w-full ${isDark ? 'border-gray-600' : 'border-gray-300'}`} />
          <h1 className={`text-lg sm:text-xl whitespace-nowrap px-2 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            أو سجل بواسطة
          </h1>
          <hr className={`border w-full ${isDark ? 'border-gray-600' : 'border-gray-300'}`} />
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
              className={`flex items-center justify-center gap-2 border border-[#38A3A5] w-full px-5 py-4 text-xl rounded-md font-medium hover:bg-[#38A3A5] hover:text-white transition-all duration-300 transform hover:scale-105 ${
                isDark ? 'bg-gray-700 text-gray-200' : 'bg-white text-black'
              }`}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Image Section */}
      <div className="w-full lg:w-1/2 flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className={`w-full max-w-md lg:max-w-7xl rounded-xl flex items-center justify-center p-4 sm:p-6 lg:p-8 transition-all duration-500 hover:scale-105 ${
          isDark
            ? 'bg-gray-700/50 border border-gray-600'
            : 'bg-[#ABE4E0]'
        }`}>
          <Image
            src="/loginImg.png"
            alt="Login illustration"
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
