'use client'

import React, { useState } from 'react'
import LoadingSpinner from '@/components/shared/Loader'

export default function SupportPage() {
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    try {
      // send to /api/support (not implemented)
      await new Promise((r) => setTimeout(r, 800))
      alert('تم إرسال الرسالة، سنرد عليك قريباً')
      setMessage('')
    } catch (err) {
      console.error(err)
      alert('فشل في إرسال الرسالة')
    } finally {
      setSending(false)
    }
  }

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">الدعم</h1>
        <form onSubmit={handleSend} className="space-y-4">
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} placeholder="اكتب رسالتك هنا..." className="w-full p-3 border rounded" />
          <div>
            <button disabled={sending} className="px-4 py-2 bg-[#38A3A5] text-white rounded">{sending ? 'جارٍ الإرسال...' : 'إرسال'}</button>
          </div>
        </form>
        <section className="mt-6 text-sm text-gray-600">
          <p>يمكنك أيضاً مراسلتنا عبر البريد: support@example.com</p>
        </section>
      </div>
    </main>
  )
}
