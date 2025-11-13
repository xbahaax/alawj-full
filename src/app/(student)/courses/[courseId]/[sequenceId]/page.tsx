'use client'

import React, { useState, useCallback, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { FaArrowLeft, FaFileDownload, FaPlayCircle } from 'react-icons/fa'
import { FaCheck, FaFilePdf, FaPlay } from 'react-icons/fa6'
import { IoIosArrowBack, IoIosArrowDown } from 'react-icons/io'
import { useCourse } from '@/context/coursesContext'
import { useTheme } from '@/context/themeContext'

const ExamIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 48 48"
    aria-label="Exam"
  >
    <path
      fill="#717171"
      fillRule="evenodd"
      d="M39 13a3 3 0 0 0-3 3v2h6v-2a3 3 0 0 0-3-3m3 7h-6v16.5l3 4.5l3-4.5zM6 9v30a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V9a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3m14 6a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2zm-1 10a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1m1 3a1 1 0 1 0 0 2h8a1 1 0 1 0 0-2zm-9-3v3h3v-3zm-1-2h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1m6.707-10.293a1 1 0 0 0-1.414-1.414L13 17.586l-1.293-1.293a1 1 0 0 0-1.414 1.414L13 20.414z"
      clipRule="evenodd"
    />
  </svg>
)

interface SideMenuProps {
  sequence: any
  courseId: string
}

const SideMenu = ({ sequence, courseId }: SideMenuProps) => {
  const { isDark } = useTheme()
  const [open, setOpen] = useState(true)

  const isAllLessonsDone = useCallback((lessons: any[]) => {
    return lessons && lessons.every((lesson) => lesson.done)
  }, [])

  const handleToggle = useCallback(() => {
    setOpen((prev) => !prev)
  }, [])

  const handleFileDownload = (e: React.MouseEvent) => {
    e.preventDefault()
    console.log('Download file:', sequence?.title)
  }

  return (
    <div
      className={`rounded-lg flex flex-col items-center justify-center py-3 my-1 px-3 sm:px-6 w-full ${
        isDark ? 'bg-gray-800' : 'bg-white'
      }`}
    >
      {sequence.id !== 1 && (
        <hr
          className={`border mb-4 w-full ${
            isDark ? 'border-gray-600' : 'border-gray-300'
          }`}
        />
      )}

      <div className="w-full flex items-center justify-between">
        <div className="p-2 sm:p-3 flex items-center justify-start">
          {isAllLessonsDone(sequence?.lessons) ? (
            <span className="py-3 sm:py-4 px-2 sm:px-3 rounded-lg flex items-center justify-center bg-green-100 text-green-600">
              <FaCheck size={15} />
            </span>
          ) : (
            <span className="py-3 sm:py-4 px-2 sm:px-3 rounded-lg bg-blue-500 text-white flex items-center justify-center">
              <FaPlay size={16} />
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col items-start justify-center gap-1 sm:gap-2 px-2 sm:px-4">
          <h3
            className={`text-lg sm:text-xl font-semibold ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            {sequence?.title}
          </h3>
          <p
            className={`text-xs sm:text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            {sequence?.lessons?.length || 0} دروس {'•'}{' '}
            {sequence?.duration || 'غير محدد'}
          </p>
        </div>

        <button
          onClick={handleToggle}
          className={`p-2 rounded-lg transition-all duration-300 hover:bg-opacity-10 hover:bg-gray-500 ${
            isDark
              ? 'text-gray-400 hover:text-gray-200'
              : 'text-gray-400 hover:text-gray-600'
          } ${open ? 'rotate-180' : ''}`}
          aria-label={open ? 'إخفاء الدروس' : 'إظهار الدروس'}
        >
          <IoIosArrowDown size={20} />
        </button>
      </div>

      {open && (
        <div className="w-full p-3 sm:p-6 mt-4 pt-4">
          <div className="flex flex-col gap-2 sm:gap-3">
            {sequence.lessons?.map((lessonItem: any, index: number) => (
              <button
                disabled={lessonItem.done}
                key={lessonItem.id || index}
                className={`w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg flex items-center justify-between hover:scale-105 sm:hover:scale-110 transition-all duration-300 ${
                  lessonItem.id === parseInt(sequence.progress)
                    ? isDark
                      ? 'bg-blue-900 bg-opacity-50'
                      : 'bg-[#DBE6FE]'
                    : isDark
                    ? 'bg-gray-700 hover:bg-gray-600'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  {lessonItem.type === 'video' ? (
                    <FaPlayCircle
                      className="text-teal-600 flex-shrink-0"
                      size={16}
                    />
                  ) : lessonItem.type === 'pdf' ? (
                    <FaFilePdf className="text-red-600 flex-shrink-0" size={16} />
                  ) : (
                    <ExamIcon />
                  )}
                  <span
                    className={`font-medium text-sm sm:text-base truncate ${
                      isDark ? 'text-gray-200' : 'text-gray-800'
                    }`}
                  >
                    {lessonItem.title}
                  </span>
                </div>

                <div
                  className={`flex items-center gap-2 sm:gap-3 flex-shrink-0 ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  {lessonItem.type !== 'pdf' ? (
                    <>
                      {lessonItem.duration && (
                        <span className="text-xs sm:text-sm hidden sm:inline">
                          {lessonItem.duration}
                        </span>
                      )}
                      <span
                        className={`p-1 sm:p-1.5 rounded-full border transition-colors ${
                          lessonItem.done
                            ? 'bg-green-500 border-green-500 text-white'
                            : isDark
                            ? 'bg-transparent border-gray-500 text-gray-500'
                            : 'bg-transparent border-gray-300 text-gray-300'
                        }`}
                      >
                        <FaCheck size={8} />
                      </span>
                    </>
                  ) : (
                    <button
                      onClick={handleFileDownload}
                      className={`p-1 sm:p-2 rounded-lg transition-colors ${
                        isDark ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                      }`}
                      aria-label="تحميل الملف"
                    >
                      <FaFileDownload size={14} />
                    </button>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function LessonPage() {
  const params = useParams()
  const { getCourse, getSequence } = useCourse()
  const { isDark } = useTheme()
  const [lesson, setLesson] = useState<any>(null)

  const course = getCourse(String(params.courseId))
  const sequence = getSequence(String(params.courseId), String(params.sequenceId))

  useEffect(() => {
    if (sequence?.lessons) {
      const currentLesson = sequence.lessons.find(
        (lesson: any) => lesson.id.toString() === sequence.progress.toString()
      )
      setLesson(currentLesson)
    }
  }, [sequence])

  return (
    <main
      dir="rtl"
      className={`p-2 sm:p-4 min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-900 text-white' : 'bg-[#F7F7F7]'
      }`}
    >
      <div className="max-w-7xl flex flex-col lg:flex-row items-start justify-center gap-3 lg:gap-4 mx-auto">
        {/* Main Content - Full width on mobile, 2/3 on desktop */}
        <div className="w-full lg:w-2/3 flex flex-col items-center justify-start gap-3 order-2 lg:order-1">
          {/* Video Section */}
          <div
            className={`w-full shadow rounded-lg py-3 sm:py-4 px-3 sm:px-6 flex flex-col items-start justify-start gap-3 sm:gap-4 ${
              isDark ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <h1
              className={`text-lg sm:text-xl lg:text-2xl font-bold ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              الدرس : {lesson?.title}
            </h1>
            <video
              controls
              className="w-full rounded-lg h-48 sm:h-64 lg:h-80 xl:h-96"
              poster="/video-placeholder.jpg"
            >
              <source src={lesson?.videoUrl} type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو
            </video>
          </div>

          {/* Teacher Info */}
          {course?.teacher && (
            <div
              className={`flex w-full shadow items-center py-3 sm:py-4 px-3 sm:px-6 rounded-lg gap-3 ${
                isDark ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <Image
                src={course.teacher_picture || '/placeholder-avatar.jpg'}
                width={48}
                height={48}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-gray-200"
                alt={course.teacher}
              />
              <span
                className={`font-medium text-sm sm:text-base ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                الأستاذ: {course.teacher}
              </span>
            </div>
          )}

          {/* Description */}
          <div
            className={`w-full flex px-3 sm:px-6 py-3 sm:py-4 gap-3 shadow rounded-lg flex-col justify-center items-start ${
              isDark ? 'bg-gray-800' : 'bg-white'
            }`}
          >
            <h1
              className={`font-bold text-lg sm:text-xl ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              الوصف
            </h1>
            <p
              className={`text-sm sm:text-md ${
                isDark ? 'text-gray-400' : 'text-gray-400'
              }`}
            >
              {lesson?.description || 'لا يوجد وصف متاح لهذا الدرس'}
            </p>
          </div>
        </div>

        {/* Sidebar - Full width on mobile, 1/3 on desktop */}
        <div
          className={`w-full lg:w-1/3 p-3 shadow-md rounded-xl order-1 lg:order-2 ${
            isDark ? 'bg-gray-800' : 'bg-white'
          }`}
        >
          <div className="relative">
            <h2
              className={`text-lg sm:text-xl lg:text-2xl font-bold p-3 sm:p-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              محتوى المادة
              <Link
                href={`/student-home/courses/${params.courseId}`}
                className={`absolute left-0 top-1/2 transform -translate-y-1/2 rounded-full p-2 transition-colors ${
                  isDark
                    ? 'bg-gray-700 text-white hover:bg-gray-600'
                    : 'bg-gray-300 text-black hover:bg-gray-400'
                }`}
              >
                <IoIosArrowBack size={18} />
              </Link>
            </h2>
            <hr
              className={`border w-full ${
                isDark ? 'border-gray-600' : 'border-gray-300'
              }`}
            />
          </div>

          <div className="space-y-2 sm:space-y-4">
            {course?.content?.map((seq: any, index: number) => (
              <SideMenu key={index} sequence={seq} courseId={String(params.courseId)} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
