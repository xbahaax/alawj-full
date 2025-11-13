'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function TeacherProfilePage() {
  const [profile, setProfile] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/teachers')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setProfile(data.teachers?.[0] || null)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <LoadingSpinner />
  if (!profile) return <div className="p-6">لم يتم العثور على ملف المعلم</div>

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg p-6">
        <h1 className="text-2xl font-semibold mb-4">الملف الشخصي للمعلم</h1>
        <p className="mb-2">الاسم: {profile.user?.name || profile.userId}</p>
        <p className="mb-2">الخبرة: {profile.experience || '—'}</p>
        <p className="mb-2">السيرة: {profile.bio || '—'}</p>
      </div>
    </main>
  )
}
