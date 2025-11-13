'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/students')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setUsers(data.students || [])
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
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">المستخدمون</h1>
        <div className="grid grid-cols-1 gap-2">
          {users.map((u) => (
            <div key={u.id} className="p-3 bg-white dark:bg-gray-800 rounded">{u.name || u.email}</div>
          ))}
        </div>
      </div>
    </main>
  )
}
