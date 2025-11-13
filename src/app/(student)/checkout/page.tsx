'use client'

import React, { useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'
import { useSearchParams, useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const [processing, setProcessing] = useState(false)
  const search = useSearchParams()
  const router = useRouter()
  const plan = search.get('plan') || 'monthly'

  const handlePay = async () => {
    setProcessing(true)
    try {
      // placeholder: create payment via /api/payments
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: plan === 'yearly' ? 79.99 : 9.99, method: 'card', description: `اشتراك ${plan}` })
      })
      if (!res.ok) throw new Error('خطأ في إنشاء الدفع')
      const data = await res.json()
      // Redirect to a success page or payment provider
      router.push('/student-home/plans')
    } catch (err) {
      console.error(err)
      alert('فشل في معالجة الدفع')
    } finally {
      setProcessing(false)
    }
  }

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">الدفع</h1>
        <p className="mb-4">الخطة: <strong>{plan}</strong></p>
        <p className="mb-4">المبلغ: <strong>{plan === 'yearly' ? '79.99 $' : '9.99 $'}</strong></p>
        <div className="space-y-3">
          <input placeholder="رقم البطاقة" className="w-full px-4 py-2 border rounded" />
          <div className="flex gap-2">
            <input placeholder="MM/YY" className="px-4 py-2 border rounded w-1/2" />
            <input placeholder="CVC" className="px-4 py-2 border rounded w-1/2" />
          </div>
          <button onClick={handlePay} disabled={processing} className="px-4 py-2 bg-[#38A3A5] text-white rounded">
            {processing ? 'جارٍ المعالجة...' : 'ادفع الآن'}
          </button>
        </div>
      </div>
    </main>
  )
}
