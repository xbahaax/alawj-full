'use client'

import React, { useState, useEffect } from 'react'
import { useUser } from '@/context/userContext'
import LoadingSpinner from '@/components/shared/Loader'
import { userAPI } from '@/lib/api'

export default function PersonalProfilePage() {
  const { user, loading } = useUser()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [grade, setGrade] = useState('')
  const [profileImage, setProfileImage] = useState('')
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (user !== false) {
      setName(user.user_name)
      setPhone(user.user_email ? user.user_email : '')
      setGrade(user.grade || '')
      setProfileImage(user.profileImage || '')
    }
  }, [user])

  if (loading) return <LoadingSpinner />
  if (!user) return (
    <main dir="rtl" className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-right">
        <h2 className="text-lg font-semibold">حساب المستخدم غير متاح</h2>
        <p className="text-gray-600 mt-2">الرجاء تسجيل الدخول للوصول إلى ملفك الشخصي.</p>
      </div>
    </main>
  )

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)
    try {
      const payload: any = { name }
      if (phone) payload.phone = phone
      if (grade) payload.grade = grade
      if (profileImage) payload.profileImage = profileImage

      const { user: updated } = await userAPI.updateProfile(payload)
      setMessage('تم حفظ التغييرات')
      // we don't update context here; UserProvider will refetch on session changes or next refresh
    } catch (err: any) {
      console.error('Failed to update profile', err)
      setMessage('فشل في حفظ التغييرات')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main dir="rtl" className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
        <h1 className="text-2xl font-semibold mb-4">الملف الشخصي</h1>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">الاسم</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">الهاتف / البريد الإلكتروني</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">المرحلة / الصف</label>
            <input value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">رابط الصورة</label>
            <input value={profileImage} onChange={(e) => setProfileImage(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
          </div>

          <div className="flex items-center gap-3">
            <button type="submit" disabled={saving} className="px-4 py-2 bg-[#38A3A5] text-white rounded-lg">{saving ? 'جارٍ الحفظ...' : 'حفظ'}</button>
            {message && <span className="text-sm text-gray-600">{message}</span>}
          </div>
        </form>

        <section className="mt-6">
          <h2 className="text-lg font-semibold mb-2">إحصائيات</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-center">
              <div className="text-2xl font-bold">{user.points}</div>
              <div className="text-sm text-gray-600">نقاط</div>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-center">
              <div className="text-2xl font-bold">{user.stats?.lessons || 0}</div>
              <div className="text-sm text-gray-600">دروس مكتملة</div>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-center">
              <div className="text-2xl font-bold">{user.streaks?.currentStreak || 0}</div>
              <div className="text-sm text-gray-600">سلسلة حالية</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
