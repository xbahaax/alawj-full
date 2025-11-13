'use client'

import React, { useState } from 'react'
import { Heart, MessageCircle, User, Image as ImageIcon, Hash, Clock, Award } from 'lucide-react'
import { RiAttachmentLine } from 'react-icons/ri'
import { PiStarFour } from 'react-icons/pi'
import { useTheme } from '@/context/themeContext'
import { useUser } from '@/context/userContext'

interface Comment {
  id: number
  user: { username: string; profilePicture: string | null }
  content: string
  timeAgo: string
}

interface Post {
  id: number
  user: {
    username: string
    grade: string
    points: number
    profilePicture: string | null
  }
  content: string
  timeAgo: string
  hashtags: string[]
  likes: number
  comments: Comment[]
  isLiked: boolean
}

const UserAvatar = ({ user, size = 'md' }: { user: any; size?: 'sm' | 'md' | 'lg' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  }

  return user?.profilePicture ? (
    <img
      src={user.profilePicture}
      alt={user.username}
      className={`${sizeClasses[size]} rounded-full object-cover`}
    />
  ) : (
    <div
      className={`${sizeClasses[size]} bg-linear-to-r from-teal-500 to-cyan-500 flex items-center justify-center rounded-full text-white shadow-lg`}
    >
      <User size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />
    </div>
  )
}

export default function BlogPage() {
  const { isDark } = useTheme()
  const { user } = useUser()
  const currentUser = user

  const [newPost, setNewPost] = useState('')
  const [newComment, setNewComment] = useState<{ [key: number]: string }>({})
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      user: {
        username: 'أحمد محمد',
        grade: 'الصف الحادي عشر - أدبي',
        points: 150,
        profilePicture: null
      },
      content:
        'أواجه صعوبة في فهم قواعد النحو والصرف في اللغة العربية. هل يمكن لأحد أن يساعدني في فهم الفرق بين الفاعل والمفعول به؟ وما هي أفضل الطرق لحفظ قواعد النحو؟',
      timeAgo: 'منذ ساعتين',
      hashtags: ['مساعدة', 'نحو', 'لغة_عربية'],
      likes: 15,
      comments: [
        {
          id: 1,
          user: { username: 'فاطمة أحمد', profilePicture: null },
          content:
            'الفاعل هو من قام بالفعل، والمفعول به هو من وقع عليه الفعل. مثال: "كتب أحمد الدرس" - أحمد فاعل، الدرس مفعول به',
          timeAgo: 'منذ ساعة'
        },
        {
          id: 2,
          user: { username: 'محمد علي', profilePicture: null },
          content: 'أنصحك بحفظ القواعد من خلال الأمثلة والتطبيق العملي. جرب حل تمارين يومية',
          timeAgo: 'منذ 30 دقيقة'
        }
      ],
      isLiked: false
    },
    {
      id: 2,
      user: {
        username: 'سارة خالد',
        grade: 'الصف الثاني عشر - علمي',
        points: 230,
        profilePicture: null
      },
      content: 'هل يمكن لأحد أن يشرح لي مفهوم التفاضل في الرياضيات؟ أجد صعوبة في فهم القواعد الأساسية',
      timeAgo: 'منذ 3 ساعات',
      hashtags: ['رياضيات', 'تفاضل', 'مساعدة'],
      likes: 8,
      comments: [
        {
          id: 1,
          user: { username: 'خالد أحمد', profilePicture: null },
          content: 'التفاضل يساعد في إيجاد معدل التغير اللحظي. ابدأي بفهم مفهوم الميل أولاً',
          timeAgo: 'منذ ساعتين'
        }
      ],
      isLiked: true
    },
    {
      id: 3,
      user: {
        username: 'يوسف محمود',
        grade: 'الصف العاشر - علمي',
        points: 95,
        profilePicture: null
      },
      content: 'مشاركة ملخص مفيد لدرس الكيمياء العضوية. هذه الطريقة ساعدتني كثيراً في الفهم والحفظ',
      timeAgo: 'منذ 5 ساعات',
      hashtags: ['كيمياء', 'ملخص', 'دراسة'],
      likes: 22,
      comments: [
        {
          id: 1,
          user: { username: 'مريم سالم', profilePicture: null },
          content: 'شكراً لك! هذا مفيد جداً',
          timeAgo: 'منذ 4 ساعات'
        },
        {
          id: 2,
          user: { username: 'علي حسن', profilePicture: null },
          content: 'هل يمكنك مشاركة المزيد من الملخصات؟',
          timeAgo: 'منذ 3 ساعات'
        },
        {
          id: 3,
          user: { username: 'نور الدين', profilePicture: null },
          content: 'ممتاز! أحتاج هذا للامتحان القادم',
          timeAgo: 'منذ ساعتين'
        }
      ],
      isLiked: false
    }
  ])

  const handlePost = () => {
    if (newPost.trim() && currentUser && typeof currentUser !== 'boolean') {
      const hashtags = newPost.match(/#[\u0600-\u06FF\w]+/g) || []
      const cleanHashtags = hashtags.map((tag) => tag.replace('#', ''))

      const post: Post = {
        id: posts.length + 1,
        user: {
          username: currentUser.user_name,
          grade: currentUser.grade || 'غير محدد',
          points: currentUser.points || 0,
          profilePicture: currentUser.profileImage || null
        },
        content: newPost,
        timeAgo: 'الآن',
        hashtags: cleanHashtags,
        likes: 0,
        comments: [],
        isLiked: false
      }

      setPosts([post, ...posts])
      setNewPost('')
    }
  }

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked ? post.likes - 1 : post.likes + 1
          }
        }
        return post
      })
    )
  }

  const handleComment = (postId: number) => {
    const commentText = newComment[postId]
    if (commentText && commentText.trim() && currentUser && typeof currentUser !== 'boolean') {
      setPosts(
        posts.map((post) => {
          if (post.id === postId) {
            const comment: Comment = {
              id: post.comments.length + 1,
              user: { username: currentUser.user_name, profilePicture: null },
              content: commentText,
              timeAgo: 'الآن'
            }
            return {
              ...post,
              comments: [...post.comments, comment]
            }
          }
          return post
        })
      )
      setNewComment({ ...newComment, [postId]: '' })
    }
  }

  const Post = ({ post, index }: { post: Post; index: number }) => {
    const [showComments, setShowComments] = useState(false)

    return (
      <div
        className={`${
          isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
        } border rounded-xl p-6 mb-6 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1`}
        style={{
          animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
        }}
      >
        {/* User Info */}
        <div className="flex items-start gap-4 mb-4">
          <UserAvatar user={post.user} />
          <div className="flex items-start w-full justify-between">
            <div className="flex-1 items-center gap-2 mb-1">
              <div className="flex items-center gap-2">
                <h3 className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {post.user.username}
                </h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {post.user.grade}
                </p>
              </div>

              <div className="flex items-center gap-1 text-gray-500">
                <PiStarFour size={15} />
                <span className="text-sm font-medium">+{post.user.points}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-1">
              <Clock size={14} className="text-gray-500" />
              <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {post.timeAgo}
              </span>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className={`text-base leading-relaxed mb-3 ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>
            {post.content}
          </p>

          {/* Hashtags */}
          {post.hashtags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.hashtags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-medium hover:bg-teal-200 transition-colors cursor-pointer"
                >
                  <Hash size={12} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-6">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 transition-all duration-200 hover:scale-105 ${
                  post.isLiked
                    ? 'text-red-500'
                    : isDark
                    ? 'text-gray-400 hover:text-red-400'
                    : 'text-gray-600 hover:text-red-500'
                }`}
              >
                <Heart size={20} className={`transition-colors ${post.isLiked ? 'fill-current' : ''}`} />
                <span className="font-medium">{post.likes} إعجاب</span>
              </button>

              <button
                onClick={() => setShowComments(!showComments)}
                className={`flex items-center gap-2 transition-colors ${
                  isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <MessageCircle size={20} />
                <span className="font-medium">{post.comments.length} تعليق</span>
              </button>
            </div>
          </div>

          {/* Comments Section */}
          {showComments && (
            <div className="space-y-4 animate-fadeIn">
              {/* Add Comment */}
              <div className="flex items-start gap-3">
                <UserAvatar user={currentUser} size="sm" />
                <div className="flex-1 flex gap-2">
                  <input
                    type="text"
                    placeholder="اكتب تعليقاً..."
                    value={newComment[post.id] || ''}
                    onChange={(e) => setNewComment({ ...newComment, [post.id]: e.target.value })}
                    className={`flex-1 px-3 py-2 rounded-lg border ${
                      isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-teal-500`}
                    onKeyPress={(e) => e.key === 'Enter' && handleComment(post.id)}
                  />
                  <button
                    onClick={() => handleComment(post.id)}
                    className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                  >
                    إرسال
                  </button>
                </div>
              </div>

              {/* Comments List */}
              {post.comments.map((comment, idx) => (
                <div
                  key={comment.id}
                  className="flex items-start gap-3 animate-slideInLeft"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <UserAvatar user={comment.user} size="sm" />
                  <div className={`flex-1 p-3 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {comment.user.username}
                      </span>
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        {comment.timeAgo}
                      </span>
                    </div>
                    <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{comment.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  const topStudents = [
    { username: 'محمد العلي', points: 450, grade: 'الصف الثاني عشر - علمي' },
    { username: 'فاطمة سالم', points: 380, grade: 'الصف الحادي عشر - أدبي' },
    { username: 'أحمد خالد', points: 320, grade: 'الصف الثاني عشر - علمي' },
    { username: 'نور الدين', points: 290, grade: 'الصف العاشر - علمي' },
    { username: 'مريم أحمد', points: 250, grade: 'الصف الحادي عشر - أدبي' }
  ]

  return (
    <main
      dir="rtl"
      className={`p-4 sm:p-6 min-h-screen transition-all duration-500 ${
        isDark ? 'bg-gray-900 text-white' : 'bg-linear-to-br from-gray-50 to-blue-50'
      }`}
    >
      <style>
        {`
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          
          .animate-slideIn {
            animation: slideIn 0.5s ease-out;
          }
          
          .animate-slideInLeft {
            animation: slideInLeft 0.3s ease-out both;
          }
          
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-8">
        {/* Main Content */}
        <div className="flex flex-col justify-start items-start w-full lg:w-2/3">
          {/* Create Post Section */}
          <div
            className={`${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } w-full gap-3 p-6 rounded-xl border shadow-lg mb-6 transition-all duration-300 hover:shadow-xl`}
          >
            <div className="flex items-start gap-4">
              <UserAvatar user={currentUser} />
              <div className="w-full flex flex-col justify-start gap-4">
                <textarea
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className={`border-2 w-full rounded-lg p-4 transition-all duration-200 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none ${
                    isDark
                      ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400'
                      : 'border-gray-300 bg-gray-50 placeholder-gray-500'
                  }`}
                  rows={4}
                  placeholder="شارك مشكلتك الأكاديمية مع زملائك... استخدم # لإضافة الهاشتاجات"
                />
                <div className="w-full flex items-center justify-between">
                  <div className="flex items-center gap-6 text-gray-500">
                    <button className="flex gap-2 items-center hover:text-teal-500 transition-colors">
                      <ImageIcon size={20} />
                      <span>صورة</span>
                    </button>
                    <button className="flex gap-2 items-center hover:text-teal-500 transition-colors">
                      <RiAttachmentLine size={20} />
                      <span>ملف</span>
                    </button>
                  </div>
                  <button
                    onClick={handlePost}
                    disabled={!newPost.trim()}
                    className="bg-linear-to-r from-teal-500 to-cyan-500 text-white rounded-lg px-6 py-2 font-medium 
                    hover:from-teal-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105 
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
                  >
                    نشر
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="w-full">
            {posts.map((post, index) => (
              <Post key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col justify-start items-start w-full lg:w-1/3 space-y-6">
          {/* Top Students */}
          <div
            className={`${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } w-full p-6 rounded-xl border shadow-lg`}
          >
            <h3
              className={`text-lg font-bold mb-4 flex items-center gap-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              <Award className="text-yellow-500" size={20} />
              أفضل الطلاب
            </h3>
            <div className="space-y-3">
              {topStudents.map((student, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 hover:scale-105 ${
                    isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-linear-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold">
                    {idx + 1}
                  </div>
                  <UserAvatar user={student} size="sm" />
                  <div className="flex-1">
                    <p className={`font-medium text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {student.username}
                    </p>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{student.grade}</p>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Award size={14} />
                    <span className="text-sm font-bold">{student.points}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Hashtags */}
          <div
            className={`${
              isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
            } w-full p-6 rounded-xl border shadow-lg`}
          >
            <h3
              className={`text-lg font-bold mb-4 flex items-center gap-2 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              المواضيع الشائعة
            </h3>
            <div className="space-y-3">
              {[
                { tag: 'رياضيات', posts: 45 },
                { tag: 'فيزياء', posts: 32 },
                { tag: 'كيمياء', posts: 28 },
                { tag: 'لغة_عربية', posts: 24 }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all duration-200 cursor-pointer transform hover:scale-105 ${
                    isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.tag}</span>
                  </div>
                  <span
                    className={`text-sm p-2 rounded-full ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                  >
                    {item.posts} منشور
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
