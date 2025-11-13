'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function TeacherDashboard() {
  const [stats, setStats] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/teachers')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setStats({ teachersCount: data.teachers?.length || 0 })
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">لوحة المعلم</h1>
        <div className="p-4 bg-white dark:bg-gray-800 rounded">عدد المعلمين: {stats?.teachersCount}</div>
      </div>
    </main>
  )
}
