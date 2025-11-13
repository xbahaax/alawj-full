'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        const res = await fetch('/api/payments')
        if (!res.ok) throw new Error('Failed')
        const data = await res.json()
        setPayments(data.payments || [])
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
        <h1 className="text-2xl font-semibold mb-4">المدفوعات</h1>
        <div className="overflow-auto bg-white dark:bg-gray-800 rounded shadow">
          <table className="w-full text-right">
            <thead>
              <tr className="text-sm text-gray-500">
                <th className="p-3">معرف</th>
                <th className="p-3">المبلغ</th>
                <th className="p-3">المستخدم</th>
                <th className="p-3">حالة</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">{p.id}</td>
                  <td className="p-3">{p.amount}</td>
                  <td className="p-3">{p.user?.name || p.userId}</td>
                  <td className="p-3">{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
