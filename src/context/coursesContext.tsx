'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { coursesAPI } from '@/lib/api'
import { useSession } from 'next-auth/react'

interface Lesson {
  id: number
  done: boolean
  type: 'video' | 'pdf' | 'exam'
  title: string
  duration?: string
  description?: string
}

interface Unit {
  id: number
  title: string
  description: string
  duration: string
  progress: string
  lessons: Lesson[]
}

interface Course {
  id: string
  title: string
  link: string
  picture: string
  teacher: string
  teacher_picture: string
  enrolled: boolean
  lessons: number
  lessons_taken: number
  keywords: string[]
  description?: string
  content: Unit[]
}

interface Plan {
  type: string
  price: string
  description: string
  features: string[]
}

interface CourseContextType {
  courses: Course[]
  getCourse: (id: string) => Course | undefined
  getSequence: (courseId: string, sequenceId: string) => Unit | undefined
  courses_basket: Course[]
  setCourses_basket: (courses: Course[]) => void
  monthly_plans: Plan[]
  daily_plans: Plan[]
  getPlans: (planType: string) => Plan | undefined
}

const CourseContext = createContext<CourseContextType | undefined>(undefined)

interface CourseProviderProps {
  children: ReactNode
}

const CourseProvider = ({ children }: CourseProviderProps) => {
  const { data: session } = useSession()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [courses_basket, setCourses_basket] = useState<Course[]>([])

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        const { courses: apiCourses } = await coursesAPI.getAll({ published: true })
        
        // Transform API data to match our Course interface
        const transformedCourses: Course[] = apiCourses.map((course: any) => ({
          id: course.id,
          title: course.title,
          link: `/student/courses/${course.id}`,
          picture: course.picture || '/default-course.png',
          teacher: course.teacher?.user?.name || 'غير محدد',
          teacher_picture: course.teacher?.user?.profileImage || '/default-teacher.png',
          enrolled: course._count?.enrollments > 0,
          lessons: course.lessonsCount || 0,
          lessons_taken: 0, // Will be calculated from enrollment progress
          keywords: course.keywords || [],
          description: course.description,
          content: course.sequences?.map((seq: any) => ({
            id: seq.id,
            title: seq.title,
            description: seq.description || '',
            duration: `${seq.lessons?.length || 0} دروس`,
            progress: '0%',
            lessons: seq.lessons?.map((lesson: any) => ({
              id: lesson.id,
              done: false,
              type: lesson.type.toLowerCase() as 'video' | 'pdf' | 'exam',
              title: lesson.title,
              duration: lesson.duration || '',
              description: lesson.description
            })) || []
          })) || []
        }))

        setCourses(transformedCourses)
      } catch (error) {
        console.error('Failed to fetch courses:', error)
        // Keep empty array on error
        setCourses([])
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [session])

  const daily_plans: Plan[] = [
    {
      type: "Basic",
      price: "300 دج",
      description: "الحصة المسجلة",
      features: ["فيديو بجودة عالية (مدة ساعتين)"],
    },
    {
      type: "Standard",
      price: "600 – 800 دج",
      description: "الحصة المسجلة + موارد",
      features: [
        "فيديو بجودة عالية (مدة ساعتين)",
        "ملف PDF / تلخيصات",
        "أمثلة أو بعض التمارين النموذجية",
      ],
    },
  ]

  const monthly_plans: Plan[] = [
    {
      type: "Premium",
      price: "1000 – 1200 دج",
      description: "الحصة المباشرة + موارد",
      features: [
        "4 جلسات مباشرة (ساعتين)",
        "تفاعل مباشر",
        "تسجيل الحصة متاح للطالب بعد الجلسة",
        "موارد إضافية (PDF)",
      ],
    },
  ]

  const getCourse = (id: string): Course | undefined => {
    return courses.find((course) => course.id === id)
  }

  const getPlans = (planType: string): Plan | undefined => {
    return daily_plans.find(plan => plan.type === planType) || 
           monthly_plans.find(plan => plan.type === planType)
  }

  const getSequence = (courseId: string, sequenceId: string): Unit | undefined => {
    const course = getCourse(courseId)
    return course?.content?.find((section) => section.id.toString() === sequenceId)
  }

  return (
    <CourseContext.Provider value={{ 
      courses, 
      getCourse, 
      getSequence, 
      courses_basket, 
      setCourses_basket, 
      monthly_plans, 
      daily_plans, 
      getPlans 
    }}>
      {children}
    </CourseContext.Provider>
  )
}

export default CourseProvider

export const useCourse = () => {
  const context = useContext(CourseContext)
  if (!context) {
    throw new Error('useCourse must be used within a CourseProvider')
  }
  return context
}
