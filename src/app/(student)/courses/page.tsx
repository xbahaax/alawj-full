'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCourse } from '@/context/coursesContext'
import { useTheme } from '@/context/themeContext'
import LoadingSpinner from '@/components/shared/Loader'
import { useUser } from '@/context/userContext'

const QuoteElement = () => {
  const [isVisible, setIsVisible] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div
      dir='rtl'
      className={`relative px-6 py-1 mx-auto rounded-xl bg-gradient-to-r from-[#153E3F] via-[#2C7F80] to-[#38A3A5] w-full flex items-center justify-center transform transition-all duration-1000 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <div className='flex relative items-center justify-center -top-5 w-1/4'>
        <Image
          src="/books.png"
          alt="books"
          width={160}
          height={160}
          className={`h-40 w-auto object-cover transform transition-all duration-1200 delay-300 ${
            isVisible ? 'scale-100 rotate-0' : 'scale-75 -rotate-12'
          }`}
        />
      </div>
      <div className={`w-full text-white gap-3 flex flex-col items-center justify-start text-right px-4 transform transition-all duration-1000 delay-500 ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
      }`}>
        <h1 className='w-full font-bold text-right text-2xl sm:text-3xl transition-all duration-300 hover:scale-105'>
          تعلم أكثر... تصل أبعد
        </h1>
        <p className='w-full text-right text-sm sm:text-md max-w-xl mr-0 ml-auto leading-relaxed'>
          كل معرفة جديدة تفتح أفقًا أوسع, فكلما تعلمت أكثر، زادت فرصك للتميز، واتسع الطريق أمامك لتصل أبعد مما تتخيل.
        </p>
      </div>
    </div>
  )
}

interface CourseCardProps {
  course: any
  index: number
}

const CourseCard = ({ course, index }: CourseCardProps) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const { isDark } = useTheme()
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 150)
    return () => clearTimeout(timer)
  }, [index])

  const progressPercentage = Math.floor((course.lessons_taken / course.lessons) * 100)

  return (
    <div
      onClick={() => router.push(`/student-home/courses/${course.id}`)}
      dir='rtl'
      className={`w-full flex flex-col rounded-2xl p-3 items-center justify-start mt-6 gap-1 shadow-lg hover:shadow-2xl transform transition-all duration-500 cursor-pointer ${
        isDark
          ? 'bg-gray-800 border border-gray-700 hover:border-gray-600'
          : 'bg-white'
      } ${
        isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
      } ${isHovered ? 'scale-105 -translate-y-2' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-full overflow-hidden rounded-2xl mb-3">
        <Image
          src={course.picture}
          alt={course.title}
          width={400}
          height={200}
          className={`h-50 w-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
      </div>

      <h2 className={`text-lg sm:text-xl w-full text-right font-bold transition-all duration-300 ${
        isHovered ? 'text-[#38A3A5]' : isDark ? 'text-gray-200' : 'text-black'
      }`}>
        {course.title}
      </h2>

      <p className={`text-xs sm:text-sm w-full transition-colors duration-300 ${
        isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
      }`}>
        الاستاذ: {course.teacher}
      </p>

      {course.enrolled ? (
        <div className='w-full my-4 px-2 font-bold flex flex-col items-start justify-start gap-2'>
          <div className='flex items-center justify-between w-full text-sm sm:text-md'>
            <p className={`transition-colors duration-300 hover:text-[#38A3A5] ${
              isDark ? 'text-gray-300' : 'text-black'
            }`}>
              {course.lessons_taken}/{course.lessons} درس
            </p>
            <p className={`transition-all duration-300 ${
              progressPercentage >= 70 ? 'text-green-600' : progressPercentage >= 40 ? 'text-yellow-600' : 'text-red-500'
            }`}>
              {progressPercentage}%
            </p>
          </div>
          <div dir='rtl' className={`w-full h-2 rounded-full overflow-hidden ${
            isDark ? 'bg-gray-700' : 'bg-[#D9D9D9]'
          }`}>
            <div
              className='h-full bg-[#38A3A5] mr-auto rounded-full transition-all duration-1000 ease-out transform origin-right'
              style={{
                width: isVisible ? `${progressPercentage}%` : '0%',
                boxShadow: isHovered ? '0 0 10px rgba(56, 163, 165, 0.5)' : 'none'
              }}
            />
          </div>
        </div>
      ) : (
        <div className='w-full my-4 px-2 flex items-center justify-between'>
          <b className={`text-sm sm:text-base transition-colors duration-300 hover:text-[#38A3A5] ${
            isDark ? 'text-gray-200' : 'text-black'
          }`}>
            {course.lessons} درس
          </b>
          <button className='bg-[#38A3A5] text-white py-2 px-3 sm:px-4 rounded-lg text-sm sm:text-base transition-all duration-300 hover:bg-[#2C7F80] hover:scale-105 hover:shadow-lg active:scale-95 transform'>
            تسجيل
          </button>
        </div>
      )}
    </div>
  )
}

export default function CoursesPage() {
  const { courses } = useCourse()
  const { isDark } = useTheme()
  const { loading } = useUser()
  
  return loading ? (
    <LoadingSpinner />
  ) : (
    <main className={`p-4 sm:p-6 min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto">
        <QuoteElement />
        <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 mt-6 gap-4 sm:gap-6'>
          {courses.map((course, index) => (
            <CourseCard key={`${course.id}-${index}`} course={course} index={index} />
          ))}
        </div>
      </div>
    </main>
  )
}
