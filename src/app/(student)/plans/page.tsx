'use client'

import React, { useEffect, useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // In a real app we'd fetch plans from /api/payments/plans
    const demoPlans = [
      { id: 'monthly', title: 'اشتراك شهري', price: '9.99', features: ['دروس غير محدودة', 'دعم'] },
      { id: 'yearly', title: 'اشتراك سنوي', price: '79.99', features: ['خصم 30%', 'دروس غير محدودة', 'دعم أسرع'] },
    ]
    setPlans(demoPlans)
    setLoading(false)
  }, [])

  if (loading) return <LoadingSpinner />

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">خطط الاشتراك</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plans.map((p) => (
            <div key={p.id} className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow">
              <h2 className="text-lg font-bold">{p.title}</h2>
              <p className="text-2xl text-[#38A3A5] font-semibold">{p.price} $</p>
              <ul className="mt-2 list-disc mr-5 text-sm">
                {p.features.map((f: string) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="mt-4">
                <a href="/student-home/checkout?plan=" className="px-4 py-2 bg-[#38A3A5] text-white rounded">اشترك</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
