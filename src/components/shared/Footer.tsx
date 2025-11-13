'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer dir='rtl' className='w-full bg-[#38A3A5] text-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Logo and Description */}
          <div className='flex flex-col gap-4'>
            <Image src="/logo.png" alt="El-Awj Logo" width={128} height={48} />
            <p className='text-sm opacity-90'>
              منصة تعليمية تهدف إلى تطوير مهارات الطلاب وتحسين مستواهم الأكاديمي
            </p>
          </div>

          {/* Quick Links */}
          <div className='flex flex-col gap-4'>
            <h3 className='text-lg font-semibold'>روابط سريعة</h3>
            <div className='flex flex-col gap-2'>
              <Link href="/" className='hover:underline'>الرئيسية</Link>
              <Link href="/courses" className='hover:underline'>الدورات</Link>
              <Link href="/about" className='hover:underline'>من نحن</Link>
              <Link href="/contact" className='hover:underline'>اتصل بنا</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className='flex flex-col gap-4'>
            <h3 className='text-lg font-semibold'>معلومات التواصل</h3>
            <div className='flex flex-col gap-2'>
              <p>البريد الإلكتروني: info@el-awj.com</p>
              <p>الهاتف: +123 456 789</p>
              <p>العنوان: المملكة العربية السعودية</p>
            </div>
          </div>

          {/* Social Media */}
          <div className='flex flex-col gap-4'>
            <h3 className='text-lg font-semibold'>تابعنا على</h3>
            <div className='flex gap-4'>
              <a href="#" className='hover:opacity-80 transition-opacity' aria-label="Twitter">
                <FaTwitter className='w-6 h-6' />
              </a>
              <a href="#" className='hover:opacity-80 transition-opacity' aria-label="Facebook">
                <FaFacebook className='w-6 h-6' />
              </a>
              <a href="#" className='hover:opacity-80 transition-opacity' aria-label="Instagram">
                <FaInstagram className='w-6 h-6' />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className='mt-8 pt-8 border-t border-white/20 text-center'>
          <p className='text-sm opacity-90'>
            © {new Date().getFullYear()} El-Awj. جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
