'use client'

import React from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { useArticle } from '@/context/articleContext'
import { useTheme } from '@/context/themeContext'
import { ArrowLeft, Clock, Eye } from 'lucide-react'

export default function ArticleDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { getArticle } = useArticle()
  const { isDark } = useTheme()
  
  const article = getArticle(Number(params.id))

  if (!article) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <h2 className={`text-2xl font-bold mb-4 ${
            isDark ? 'text-gray-200' : 'text-gray-800'
          }`}>
            المقال غير موجود
          </h2>
          <button
            onClick={() => router.push('/student-home/articles')}
            className="text-[#38A3A5] hover:text-[#2C7F80] hover:underline"
          >
            العودة للمقالات
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}
      dir="rtl"
    >
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <button
              onClick={() => router.push('/student-home/articles')}
              className={`flex items-center gap-2 p-3 rounded-lg transition-colors duration-200 ${
                isDark
                  ? 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } shadow-md`}
            >
              <ArrowLeft size={20} />
              <span>العودة للرئيسية</span>
            </button>
          </div>

          {/* Article Content */}
          <div
            className={`rounded-xl p-8 shadow-lg ${
              isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'
            }`}
          >
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                {article.icon}
                <span
                  className={`text-sm px-3 py-1 rounded-full ${
                    isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {article.category}
                </span>
              </div>

              <h1
                className={`text-3xl font-bold mb-4 ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}
              >
                {article.title}
              </h1>

              {/* Meta Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                    <span className={isDark ? 'text-gray-300' : 'text-gray-600'}>
                      {article.author}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                      {article.readTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
                    <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>
                      {article.views}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Article Image */}
            {article.picture && (
              <div className="relative w-full h-64 mb-8 rounded-lg overflow-hidden">
                <Image
                  src={article.picture}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div
              className={`prose max-w-none ${isDark ? 'prose-invert' : ''}`}
            >
              <div className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                {article.content.split('\n').map((line, index) => {
                  const trimmedLine = line.trim()
                  
                  if (trimmedLine.startsWith('# ')) {
                    return (
                      <h1
                        key={index}
                        className={`text-2xl font-bold mb-4 mt-6 ${
                          isDark ? 'text-gray-100' : 'text-gray-900'
                        }`}
                      >
                        {trimmedLine.substring(2)}
                      </h1>
                    )
                  }
                  if (trimmedLine.startsWith('## ')) {
                    return (
                      <h2
                        key={index}
                        className={`text-xl font-semibold mb-3 mt-5 ${
                          isDark ? 'text-gray-200' : 'text-gray-800'
                        }`}
                      >
                        {trimmedLine.substring(3)}
                      </h2>
                    )
                  }
                  if (trimmedLine.startsWith('### ')) {
                    return (
                      <h3
                        key={index}
                        className={`text-lg font-medium mb-2 mt-4 ${
                          isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}
                      >
                        {trimmedLine.substring(4)}
                      </h3>
                    )
                  }
                  if (trimmedLine.startsWith('- ')) {
                    return (
                      <li key={index} className="mb-1 mr-6">
                        {trimmedLine.substring(2)}
                      </li>
                    )
                  }
                  if (trimmedLine.match(/^\d+\. /)) {
                    return (
                      <li key={index} className="mb-1 mr-6">
                        {trimmedLine.substring(trimmedLine.indexOf('. ') + 2)}
                      </li>
                    )
                  }
                  if (trimmedLine === '') {
                    return <br key={index} />
                  }
                  return (
                    <p key={index} className="mb-3 leading-relaxed">
                      {trimmedLine}
                    </p>
                  )
                })}
              </div>
            </div>

            {/* Keywords */}
            {article.keywords && article.keywords.length > 0 && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3
                  className={`font-semibold mb-3 ${
                    isDark ? 'text-gray-200' : 'text-gray-900'
                  }`}
                >
                  الكلمات المفتاحية:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {article.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 rounded-full text-sm ${
                        isDark
                          ? 'bg-gray-700 text-gray-300'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
