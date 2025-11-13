'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function TeacherStudentsPage() {
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/students')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setStudents(data.students || [])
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
        <h1 className="text-2xl font-semibold mb-4">طلاب المعلم</h1>
        <div className="grid grid-cols-1 gap-2">
          {students.map((s) => (
            <div key={s.id} className="p-3 bg-white dark:bg-gray-800 rounded">{s.name || s.email}</div>
          ))}
        </div>
      </div>
    </main>
  )
}
