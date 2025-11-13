'use client'

import React from 'react'
import Link from 'next/link'

export default function UnauthorizedPage() {
  return (
    <main dir="rtl" className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-right">
        <h1 className="text-2xl font-semibold mb-4">غير مصرح</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          ليس لديك صلاحية لعرض هذه الصفحة. إذا كنت تعتقد أن هذا خطأ، يرجى تسجيل الدخول بحساب يمتلك الأذونات المناسبة أو الاتصال بالمسؤول.
        </p>
        <div className="flex gap-3">
          <Link href="/login" className="px-4 py-2 bg-[#38A3A5] text-white rounded-lg hover:bg-[#2C7F80]">تسجيل الدخول</Link>
          <Link href="/" className="px-4 py-2 border rounded-lg">العودة إلى الصفحة الرئيسية</Link>
        </div>
      </div>
    </main>
  )
}
