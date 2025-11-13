'use client'

import React, { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCourse } from '@/context/coursesContext'
import { useTheme } from '@/context/themeContext'
import LoadingSpinner from '@/components/shared/Loader'
import { User, BookOpen, ChevronLeft } from 'lucide-react'

export default function CoursePage() {
  const params = useParams()
  const router = useRouter()
  const { getCourse } = useCourse()
  const { isDark } = useTheme()
  const [course, setCourse] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const fetchCourse = async () => {
      if (params.id) {
        const courseData = await getCourse(String(params.id))
        setCourse(courseData)
        setLoading(false)
        setTimeout(() => setIsVisible(true), 100)
      }
    }
    fetchCourse()
  }, [params.id, getCourse])

  if (loading) return <LoadingSpinner />
  if (!course) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          الدورة غير موجودة
        </p>
      </div>
    )
  }

  const progressPercentage = course.enrolled 
    ? Math.floor((course.lessons_taken / course.lessons) * 100) 
    : 0

  return (
    <main className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className={`w-full transform transition-all duration-1000 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        <div className="relative w-full h-80 overflow-hidden">
          <Image
            src={course.picture}
            alt={course.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 right-0 p-8 text-white max-w-3xl">
            <h1 className="text-4xl font-bold mb-3 drop-shadow-lg">{course.title}</h1>
            <p className="text-lg opacity-90 leading-relaxed drop-shadow-md">
              {course.description}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className={`rounded-xl p-6 mb-6 transition-all duration-500 delay-200 ${
            isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
          } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex items-center gap-6 mb-6">
              <div className={`p-3 rounded-full ${
                isDark ? 'bg-gray-700' : 'bg-gray-100'
              }`}>
                <User size={32} className="text-[#38A3A5]" />
              </div>
              <div>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  الأستاذ
                </p>
                <p className={`text-xl font-bold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                  {course.teacher}
                </p>
              </div>
            </div>

            {course.keywords && course.keywords.length > 0 && (
              <div className="mb-6">
                <p className={`text-sm mb-3 font-semibold ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  الكلمات المفتاحية:
                </p>
                <div className="flex flex-wrap gap-2" dir="rtl">
                  {course.keywords.map((keyword: string, index: number) => (
                    <span
                      key={index}
                      className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium hover:bg-purple-200 transition-colors duration-300"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 text-[#38A3A5]">
              <BookOpen size={24} />
              <span className="text-lg font-semibold">
                {course.lessons} {course.lessons === 1 ? 'درس' : 'دروس'}
              </span>
            </div>
          </div>

          {course.enrolled ? (
            <div className={`rounded-xl p-6 transition-all duration-500 delay-400 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className={`text-2xl font-bold ${
                  isDark ? 'text-gray-200' : 'text-gray-800'
                }`}>
                  تقدمك في الدورة
                </h2>
                <span className={`text-3xl font-bold ${
                  progressPercentage >= 70 
                    ? 'text-green-600' 
                    : progressPercentage >= 40 
                    ? 'text-yellow-600' 
                    : 'text-red-500'
                }`}>
                  {progressPercentage}%
                </span>
              </div>

              <div className="flex items-center justify-between mb-3">
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {course.lessons_taken} من {course.lessons} دروس مكتملة
                </p>
              </div>

              <div dir="rtl" className={`w-full h-3 rounded-full overflow-hidden ${
                isDark ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <div
                  className="h-full bg-[#38A3A5] mr-auto rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <button
                onClick={() => router.push(`/student-home/courses/${course.id}/lesson`)}
                className="w-full mt-6 bg-[#38A3A5] text-white py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:bg-[#2C7F80] hover:shadow-xl hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                متابعة التعلم
                <ChevronLeft size={24} />
              </button>
            </div>
          ) : (
            <div className={`rounded-xl p-6 text-center transition-all duration-500 delay-400 ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg'
            } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className={`text-2xl font-bold mb-4 ${
                isDark ? 'text-gray-200' : 'text-gray-800'
              }`}>
                ابدأ رحلتك التعليمية
              </h2>
              <p className={`mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                سجل الآن للوصول إلى جميع دروس هذه الدورة
              </p>
              <button className="bg-[#38A3A5] text-white py-4 px-8 rounded-lg font-bold text-lg transition-all duration-300 hover:bg-[#2C7F80] hover:shadow-xl hover:scale-105 active:scale-95">
                التسجيل في الدورة
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
