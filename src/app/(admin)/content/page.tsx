'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function AdminContentPage() {
  const [posts, setPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/posts')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setPosts(data.posts || [])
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
        <h1 className="text-2xl font-semibold mb-4">إدارة المحتوى</h1>
        <ul className="space-y-3">
          {posts.map((p) => (
            <li key={p.id} className="p-4 bg-white dark:bg-gray-800 rounded">{p.title}</li>
          ))}
        </ul>
      </div>
    </main>
  )
}
