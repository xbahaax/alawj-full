'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useArticle } from '@/context/articleContext'
import { useTheme } from '@/context/themeContext'
import { Clock, Eye, TrendingUp } from 'lucide-react'

const HeroBanner = () => {
  return (
    <div className="bg-linear-to-r from-teal-500 to-blue-500 rounded-xl p-6 mb-8 text-white relative overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-2">ما زال لديك المزيد لتتعلمه</h2>
          <p className="text-teal-100 mb-4">
            هنا يمكنك دراسة فرعية تشمل مقالات تعليمية منظمة ومرتبة حسب علامات التبويب،
            بجانب من السهولة
          </p>
        </div>
        <div className="w-24 h-24 bg-orange-400 rounded-full flex items-center justify-center ml-6">
          <Image src="/s1.png" alt="Learning" width={96} height={96} />
        </div>
      </div>
    </div>
  )
}

interface ArticleCardProps {
  article: {
    id: number
    title: string
    category: string
    author: string
    readTime: string
    views: string
    icon: React.ReactNode
    picture: string
  }
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  const { isDark } = useTheme()
  const router = useRouter()

  const handleClick = () => {
    router.push(`/student-home/articles/${article.id}`)
  }

  return (
    <div
      className={`rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md'
      }`}
      onClick={handleClick}
    >
      <div className="relative h-48 bg-linear-to-br from-gray-200 to-gray-300">
        <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
          {article.icon}
        </div>
        <Image
          src={article.picture}
          alt={article.title}
          fill
          className="object-cover"
        />
        <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
          {article.category}
        </div>
      </div>

      <div className="p-4">
        <h3 className={`font-bold text-lg mb-2 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
          {article.title}
        </h3>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{article.readTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye size={14} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
              <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{article.views}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              {article.author}
            </span>
            <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ArticlesPage() {
  const { isDark } = useTheme()
  const { articles } = useArticle()

  return (
    <div
      className={`min-h-screen transition-colors duration-300 p-6 ${
        isDark ? 'bg-gray-900' : 'bg-gray-50'
      }`}
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto">
        <div className="space-y-8">
          <HeroBanner />

          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl font-bold ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
                المقالات المميزة
              </h2>
              <button
                className={`text-teal-500 hover:text-teal-600 flex items-center gap-2 ${
                  isDark ? 'hover:text-teal-400' : ''
                }`}
              >
                <span>عرض الكل</span>
                <TrendingUp size={16} />
              </button>
            </div>

            <p className={`text-sm mb-6 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              تحرير مقالات تعليمية متنوعة
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
