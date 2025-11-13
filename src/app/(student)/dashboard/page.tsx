'use client'

import React from 'react'
import { useTheme } from '@/context/themeContext'
import { useUser } from '@/context/userContext'
import LoadingSpinner from '@/components/shared/Loader'
import { BarChart3, Circle } from 'lucide-react'
import Image from 'next/image'

const StatsCards = () => {
  const { isDark } = useTheme()
  const { user } = useUser()
  
  const stats = [
    {
      title: "الغيابات",
      value: 0,
      subtitle: "هذا الأسبوع",
      icon: "/danger.png",
      color: "text-red-500",
    },
    {
      title: "ساعات الدراسة",
      value: user && typeof user !== 'boolean' ? user.stats?.lessons || 0 : 0,
      subtitle: "هذا الأسبوع",
      icon: "/heure.png",
      color: "text-green-500",
    },
    {
      title: "نسبة الحضور",
      value: `${user && typeof user !== 'boolean' ? user.stats?.successRate || 0 : 0}%`,
      subtitle: "",
      icon: "/lecon.png",
      color: "text-blue-500",
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`p-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 relative overflow-hidden ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md'
          }`}
        >
          <Circle 
            className="absolute -top-4 -right-4 w-16 h-16 opacity-5 text-gray-400" 
            fill="currentColor"
          />
          
          <div className="flex items-center justify-between relative z-10">
            <div className="text-right">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {stat.subtitle}
              </p>
              <p className={`font-semibold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                {stat.title}
              </p>
            </div>
            <div className="w-16 h-16 flex items-center justify-center">
              <Image src={stat.icon} alt={stat.title} width={64} height={64} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const NoDataMessage = ({ title, message }: { title: string; message: string }) => {
  const { isDark } = useTheme()
  
  return (
    <div className="text-center py-8 relative">
      <div className={`text-4xl mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
        <BarChart3 size={48} className="mx-auto opacity-50" />
      </div>
      <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        {title}
      </h3>
      <p className={`${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
        {message}
      </p>
    </div>
  )
}

export default function StudentDashboard() {
  const { isDark } = useTheme()
  const { loading } = useUser()
  
  if (loading) {
    return <LoadingSpinner />
  }
  
  return (
    <main className="p-6">
      <div className="max-w-7xl mx-auto">
        <StatsCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className={`p-6 rounded-xl transition-colors duration-300 relative overflow-hidden ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md'
          }`}>
            <h3 className={`text-xl font-bold mb-6 text-center relative z-10 ${
              isDark ? 'text-gray-200' : 'text-gray-800'
            }`}>
              تتبع الدروس
            </h3>
            <NoDataMessage 
              title="لا توجد مواد دراسية"
              message="ستظهر هنا مواضيعك الدراسية ودرجاتك عند توفرها"
            />
          </div>

          <div className={`p-6 rounded-xl transition-colors duration-300 relative overflow-hidden ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md'
          }`}>
            <h3 className={`text-xl font-bold mb-6 relative z-10 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
              نتائج الامتحانات
            </h3>
            <NoDataMessage 
              title="لا توجد نتائج امتحانات"
              message="ستظهر هنا نتائج امتحاناتك عند توفرها"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
