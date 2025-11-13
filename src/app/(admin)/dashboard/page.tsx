'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function AdminDashboard() {
  const [stats, setStats] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/admin/stats')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setStats(data.stats)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <LoadingSpinner />
  if (!stats) return <div className="p-6">لا توجد إحصائيات</div>

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">لوحة تحكم المشرف</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 bg-white dark:bg-gray-800 rounded">المستخدمين: {stats.users.total}</div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded">الدورات: {stats.courses.total}</div>
          <div className="p-4 bg-white dark:bg-gray-800 rounded">الإيرادات: {stats.payments.totalRevenue}</div>
        </div>

        <section className="mt-6">
          <h2 className="text-lg font-semibold mb-2">أحدث النشاطات</h2>
          <ul className="space-y-2">
            {stats.activities.map((a: any) => (
              <li key={a.id} className="p-3 bg-white dark:bg-gray-800 rounded">{a.title} — {a.user?.name}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
