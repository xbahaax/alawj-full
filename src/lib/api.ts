// API base URL
const API_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

// API client helper
async function apiClient<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_URL}${endpoint}`
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  }

  const response = await fetch(url, config)

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'حدث خطأ' }))
    throw new Error(error.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

// Auth API
export const authAPI = {
  register: async (data: {
    name: string
    email: string
    password: string
    phone?: string
    grade?: string
    role?: 'STUDENT' | 'TEACHER' | 'ADMIN'
  }) => {
    return apiClient<{ user: any; message: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
}

// User API
export const userAPI = {
  getProfile: async () => {
    return apiClient<{ user: any }>('/api/users/me')
  },

  updateProfile: async (data: {
    name?: string
    phone?: string
    grade?: string
    profileImage?: string
  }) => {
    return apiClient<{ user: any }>('/api/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },
}

// Courses API
export const coursesAPI = {
  getAll: async (params?: { published?: boolean; teacherId?: string }) => {
    const query = new URLSearchParams()
    if (params?.published !== undefined) query.set('published', String(params.published))
    if (params?.teacherId) query.set('teacherId', params.teacherId)
    
    const queryString = query.toString()
    return apiClient<{ courses: any[] }>(`/api/courses${queryString ? `?${queryString}` : ''}`)
  },

  getById: async (id: string) => {
    return apiClient<{ course: any }>(`/api/courses/${id}`)
  },

  create: async (data: {
    title: string
    description: string
    picture: string
    keywords?: string[]
    published?: boolean
  }) => {
    return apiClient<{ course: any }>('/api/courses', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  update: async (id: string, data: any) => {
    return apiClient<{ course: any }>(`/api/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },

  delete: async (id: string) => {
    return apiClient<{ message: string }>(`/api/courses/${id}`, {
      method: 'DELETE',
    })
  },

  enroll: async (id: string) => {
    return apiClient<{ enrollment: any }>(`/api/courses/${id}/enroll`, {
      method: 'POST',
    })
  },

  checkEnrollment: async (id: string) => {
    return apiClient<{ enrolled: boolean; enrollment: any | null }>(`/api/courses/${id}/enroll`)
  },
}

// Articles API
export const articlesAPI = {
  getAll: async (params?: { category?: string }) => {
    const query = new URLSearchParams()
    if (params?.category) query.set('category', params.category)
    
    const queryString = query.toString()
    return apiClient<{ articles: any[] }>(`/api/articles${queryString ? `?${queryString}` : ''}`)
  },

  getById: async (id: string) => {
    return apiClient<{ article: any }>(`/api/articles/${id}`)
  },

  create: async (data: {
    title: string
    description?: string
    content: string
    category: string
    picture: string
    keywords?: string[]
    authorId: string
    published?: boolean
  }) => {
    return apiClient<{ article: any }>('/api/articles', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  update: async (id: string, data: any) => {
    return apiClient<{ article: any }>(`/api/articles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  },

  delete: async (id: string) => {
    return apiClient<{ message: string }>(`/api/articles/${id}`, {
      method: 'DELETE',
    })
  },
}

export default {
  auth: authAPI,
  user: userAPI,
  courses: coursesAPI,
  articles: articlesAPI,
  badges: {
    getAll: async () => {
      return apiClient<{ badges: any[] }>('/api/badges')
    },
    create: async (data: { title: string; color: string; icon: string; event: string }) => {
      return apiClient<{ badge: any }>('/api/badges', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },
    update: async (id: string | number, data: any) => {
      return apiClient<{ badge: any }>('/api/badges', {
        method: 'PUT',
        body: JSON.stringify({ id, ...data }),
      })
    },
    delete: async (id: string | number) => {
      return apiClient<{ message: string }>(`/api/badges?id=${id}`, {
        method: 'DELETE',
      })
    }
  },
  activities: {
    getAll: async (params?: { userId?: string | number }) => {
      const qs = new URLSearchParams()
      if (params?.userId) qs.set('userId', String(params.userId))
      return apiClient<{ activities: any[] }>(`/api/activities${qs.toString() ? `?${qs.toString()}` : ''}`)
    },
    create: async (data: { title: string; meta?: any }) => {
      return apiClient<{ activity: any }>('/api/activities', {
        method: 'POST',
        body: JSON.stringify(data),
      })
    },
    delete: async (id: string | number) => {
      return apiClient<{ message: string }>(`/api/activities?id=${id}`, {
        method: 'DELETE',
      })
    }
  },
}
