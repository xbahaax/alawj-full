'use client'

import { Award, Star } from 'lucide-react'
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { PiCertificateLight } from 'react-icons/pi'
import { useSession } from 'next-auth/react'
import { userAPI } from '@/lib/api'
import api from '@/lib/api'

interface UserStats {
  lessons: number
  successRate: number
}

interface Streaks {
  currentStreak: number
  maxStreak: number
}

interface Activity {
  title: string
  date: string
}

interface Badge {
  icon: ReactNode
  color: string
  title: string
  event: string
}

interface User {
  role: 'student' | 'teacher' | 'admin' | 'super-admin'
  id: string
  user_name: string
  user_email: string
  profileImage: string | null
  stats: UserStats
  streaks: Streaks
  activities: Activity[]
  points: number
  subjects: string[]
  grade: string
  avg_time: string
  badges: Badge[]
}

interface UserContextType {
  user: User | false
  loading: boolean
  error: string | null
}

const UserContext = createContext<UserContextType | undefined>(undefined)

interface UserProviderProps {
  children: ReactNode
}

const UserProvider = ({ children }: UserProviderProps) => {
  const { data: session, status } = useSession()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [user, setUser] = useState<User | false>(false)

  useEffect(() => {
    const fetchUserData = async () => {
      if (status === 'loading') {
        return
      }

      if (!session?.user) {
        setUser(false)
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const { user: userData } = await userAPI.getProfile()

        // Transform API data to match our User interface
        const transformedUser: User = {
          role: userData.role.toLowerCase() as 'student' | 'teacher' | 'admin' | 'super-admin',
          id: userData.id,
          user_name: userData.name,
          user_email: userData.email,
          profileImage: userData.profileImage,
          stats: {
            lessons: userData.lessonsCompleted || 0,
            successRate: userData.successRate || 0
          },
          streaks: {
            currentStreak: userData.currentStreak || 0,
            maxStreak: userData.maxStreak || 0
          },
          activities: userData.activities?.map((activity: any) => ({
            title: activity.title,
            date: new Date(activity.createdAt).toLocaleDateString('ar-EG')
          })) || [],
          points: userData.points || 0,
          subjects: userData.subjects?.map((s: any) => s.subject) || [],
          grade: userData.grade || '',
          avg_time: userData.avgTime || '',
          badges: userData.badges?.map((badge: any) => ({
            icon: badge.icon === 'Award' ? <Award className='mx-3 text-yellow-500' size={40} /> :
                  badge.icon === 'Certificate' ? <PiCertificateLight size={40} /> :
                  <Star fill="yellow" className='mx-3 text-yellow-500' size={40} />,
            color: badge.color,
            title: badge.title,
            event: badge.event
          })) || []
        }

        setUser(transformedUser)
        // Try to enrich activities and badges from dedicated endpoints
        try {
          // activities for the user
          const actsRes = await api.activities.getAll({ userId: userData.id })
          const activitiesFromApi = actsRes.activities?.map((a: any) => ({
            title: a.title,
            date: new Date(a.createdAt).toLocaleDateString('ar-EG')
          })) || []

          // if user badges not present, fetch global badges
          let badgesFromApi: any[] = []
          if (!userData.badges || userData.badges.length === 0) {
            const bRes = await api.badges.getAll()
            badgesFromApi = bRes.badges || []
          }

          const badgesFromApiMapped = (badgesFromApi || []).map((badge: any) => ({
            icon: badge.icon === 'Award' ? <Award className='mx-3 text-yellow-500' size={40} /> :
                  badge.icon === 'Certificate' ? <PiCertificateLight size={40} /> :
                  <Star fill="yellow" className='mx-3 text-yellow-500' size={40} />,
            color: badge.color,
            title: badge.title,
            event: badge.event
          }))

          const updatedUser: User = {
            ...transformedUser,
            activities: activitiesFromApi.length ? activitiesFromApi : transformedUser.activities,
            badges: transformedUser.badges.length ? transformedUser.badges : (badgesFromApiMapped || [])
          }

          setUser(updatedUser)
        } catch (err) {
          // non-fatal: keep original transformedUser
          console.warn('Failed to fetch activities/badges', err)
        }
        setError(null)
      } catch (err) {
        console.error('Failed to fetch user profile:', err)
        setError('فشل في تحميل بيانات المستخدم')
        setUser(false)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [session, status])

  return (
    <UserContext.Provider value={{ user, loading, error }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
