'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { BookOpen, Beaker, Calculator } from 'lucide-react'
import { articlesAPI } from '@/lib/api'

interface Article {
  id: number
  title: string
  description?: string
  category: string
  author: string
  readTime: string
  views: string
  icon: React.ReactNode
  picture: string
  content: string
  teacher_picture?: string
  keywords?: string[]
}

interface ArticleContextType {
  articles: Article[]
  currentArticle: Article | null
  navigateToArticle: (articleId: number) => void
  backToHome: () => void
  getArticle: (id: number) => Article | undefined
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined)

export const ArticleProvider = ({ children }: { children: ReactNode }) => {
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null)
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch articles from API
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true)
        const { articles: apiArticles } = await articlesAPI.getAll()
        
        // Transform API data to match our Article interface
        const transformedArticles: Article[] = apiArticles.map((article: any) => {
          // Determine icon based on category
          let icon = <BookOpen size={16} className="text-blue-500" />
          if (article.category.includes('علمية') || article.category.includes('كيمياء')) {
            icon = <Beaker size={16} className="text-green-500" />
          } else if (article.category.includes('رياضيات')) {
            icon = <Calculator size={16} className="text-blue-500" />
          }

          return {
            id: parseInt(article.id),
            title: article.title,
            description: article.description,
            category: article.category,
            author: article.author?.user?.name || 'غير محدد',
            readTime: `${article.readTime || 5} دقائق قراءة`,
            views: `${article.views || 0} مشاهدة`,
            icon,
            picture: article.picture || '/default-article.jpg',
            content: article.content,
            teacher_picture: article.author?.user?.profileImage,
            keywords: article.keywords || []
          }
        })

        setArticles(transformedArticles)
      } catch (error) {
        console.error('Failed to fetch articles:', error)
        setArticles([])
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  const navigateToArticle = (articleId: number) => {
    const article = articles.find((article) => article.id === articleId)
    setCurrentArticle(article || null)
  }

  const backToHome = () => {
    setCurrentArticle(null)
  }

  const getArticle = (id: number) => {
    return articles.find((article) => article.id === id)
  }

  return (
    <ArticleContext.Provider
      value={{
        articles,
        currentArticle,
        navigateToArticle,
        backToHome,
        getArticle
      }}
    >
      {children}
    </ArticleContext.Provider>
  )
}

export const useArticle = () => {
  const context = useContext(ArticleContext)
  if (!context) {
    throw new Error('useArticle must be used within an ArticleProvider')
  }
  return context
}
