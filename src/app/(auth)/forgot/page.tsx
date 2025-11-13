'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Check } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function ForgotPassword() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [email, setEmail] = useState('')
    const [code, setCode] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [errors, setErrors] = useState<any>({})
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setErrors({})
        setLoading(true)
        
        try {
            if (step === 1) {
                // Send reset email
                // const response = await fetch('/api/auth/forgot-password', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({ email })
                // })
                // if (!response.ok) throw new Error('Failed to send reset email')
                setStep(2)
            } else if (step === 2) {
                // Verify code
                // const response = await fetch('/api/auth/verify-code', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({ email, code })
                // })
                // if (!response.ok) throw new Error('Invalid code')
                setStep(3)
            } else if (step === 3) {
                // Reset password
                if (newPassword !== confirmPassword) {
                    setErrors({ confirmPassword: 'كلمات المرور غير متطابقة' })
                    return
                }
                if (newPassword.length < 8) {
                    setErrors({ newPassword: 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' })
                    return
                }
                // const response = await fetch('/api/auth/reset-password', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify({ email, code, newPassword })
                // })
                // if (!response.ok) throw new Error('Failed to reset password')
                
                setStep(4)
                setTimeout(() => router.push('/login'), 2000)
            }
        } catch (error: any) {
            setErrors({ general: error.message })
        } finally {
            setLoading(false)
        }
    }

    const handleBack = () => {
        if (step > 1 && step < 4) {
            setStep(prev => prev - 1)
            setErrors({})
        }
    }

    const stepVariants = {
        hidden: { opacity: 0, x: 50, scale: 0.95 },
        visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
        exit: { opacity: 0, x: -50, scale: 0.95, transition: { duration: 0.3, ease: "easeIn" } }
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    }

    return (
        <div dir='rtl' className='w-full min-h-screen bg-cover bg-[url("/Login.png")] flex flex-col p-4 sm:p-6 lg:p-8 xl:pt-20 xl:px-30'>
            
            {/* Header */}
            <motion.div 
                className='w-full flex items-center justify-between mb-6 lg:mb-8'
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div 
                    className="flex flex-col justify-center items-start"
                    variants={itemVariants}
                >
                    <h1 className='text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-semibold text-right mb-2'>
                        إعادة تعيين كلمة المرور
                    </h1>
                    <p className='text-gray-600 text-sm sm:text-base'>
                        تتبع الخطوات التالية لإعادة تعيين كلمة المرور
                    </p>
                </motion.div>

                <motion.button
                    onClick={() => router.back()}
                    className="self-start rounded-full bg-gray-300 p-2 hover:bg-gray-400 transition-colors duration-300"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ArrowLeft className='text-2xl sm:text-3xl lg:text-4xl text-black hover:text-[#2d8285] transition-colors duration-300' />
                </motion.button>
            </motion.div>

            {/* Main Content */}
            <div className='flex-1 flex items-stretch justify-between gap-6 lg:gap-8'>
                
                {/* Form Container */}
                <motion.div
                    className="w-full lg:w-1/2 flex flex-col justify-start rounded-2xl"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    
                    {/* Progress Steps */}
                    {step < 4 && (
                        <div className="w-full mb-12 max-w-lg flex items-center justify-start">
                            {[1, 2, 3].map((stepNumber, index) => (
                                <React.Fragment key={stepNumber}>
                                    <motion.div 
                                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-lg font-semibold border-2 transition-all duration-500
                                                  ${step > stepNumber ? 'bg-[#38A3A5] border-[#38A3A5] text-white' :
                                            step === stepNumber ? 'bg-[#38A3A5] border-[#38A3A5] text-white' :
                                                'bg-gray-300 border-gray-300 text-white'}`}
                                        whileHover={{ scale: 1.1 }}
                                        animate={step === stepNumber ? { scale: [1, 1.05, 1] } : {}}
                                        transition={{ duration: 2, repeat: step === stepNumber ? Infinity : 0 }}
                                    >
                                        {step > stepNumber ? <Check className="w-6 h-6" /> : <span>{stepNumber}</span>}
                                    </motion.div>

                                    {index < 2 && (
                                        <div className="flex-1 h-1 mx-2 bg-gray-300 rounded-full relative">
                                            <motion.div 
                                                className="absolute inset-0 bg-[#38A3A5] rounded-full"
                                                initial={{ scaleX: 0 }}
                                                animate={{ scaleX: step > stepNumber ? 1 : 0 }}
                                                style={{ transformOrigin: 'right' }}
                                                transition={{ duration: 0.5, delay: 0.2 * (index + 1) }}
                                            />
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}

                    {/* Step Content */}
                    <div className="flex-1 flex h-full flex-col justify-between">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                variants={stepVariants as any}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="w-full"
                            >
                                <motion.h2 
                                    className='text-xl sm:text-2xl lg:text-3xl font-semibold text-right mb-6'
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    {step === 1 && 'الخطوة الأولى، قم بإدخال بريدك الإلكتروني'}
                                    {step === 2 && 'تم إرسال رمز مكون من 6 أرقام إلى بريدك الإلكتروني، أدخل الرمز أدناه'}
                                    {step === 3 && 'كلمة المرور الجديدة'}
                                    {step === 4 && 'تم تغيير كلمة المرور بنجاح!'}
                                </motion.h2>

                                <div className='w-full space-y-4 sm:space-y-8 xl:space-y-12'>
                                    {step === 1 && (
                                        <motion.label 
                                            className='w-full text-base sm:text-lg flex flex-col gap-6'
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            البريد الإلكتروني
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="أدخل بريدك الإلكتروني"
                                                required
                                                className="px-4 border rounded-lg py-3 text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] focus:border-transparent focus:shadow-lg hover:shadow-md"
                                            />
                                        </motion.label>
                                    )}

                                    {step === 2 && (
                                        <motion.label 
                                            className='w-full text-base sm:text-lg flex flex-col gap-3'
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 }}
                                        >
                                            رمز التحقق
                                            <input
                                                type="text"
                                                value={code}
                                                onChange={(e) => setCode(e.target.value)}
                                                placeholder="أدخل رمز التحقق"
                                                required
                                                maxLength={6}
                                                className="px-4 border rounded-lg py-3 text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] focus:border-transparent focus:shadow-lg hover:shadow-md text-center text-xl tracking-widest"
                                            />
                                        </motion.label>
                                    )}

                                    {step === 3 && (
                                        <div className="space-y-4">
                                            <motion.label 
                                                className='w-full text-base sm:text-lg flex flex-col gap-3'
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 }}
                                            >
                                                كلمة المرور الجديدة
                                                <input
                                                    type="password"
                                                    value={newPassword}
                                                    onChange={(e) => setNewPassword(e.target.value)}
                                                    placeholder="أدخل كلمة المرور الجديدة"
                                                    required
                                                    className={`px-4 border rounded-lg py-3 text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] focus:border-transparent focus:shadow-lg hover:shadow-md ${errors.newPassword ? 'border-red-500' : ''}`}
                                                />
                                                {errors.newPassword && (
                                                    <span className="text-red-500 text-sm">{errors.newPassword}</span>
                                                )}
                                            </motion.label>

                                            <motion.label 
                                                className='w-full text-base sm:text-lg flex flex-col gap-3'
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.4 }}
                                            >
                                                تأكيد كلمة المرور
                                                <input
                                                    type="password"
                                                    value={confirmPassword}
                                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                                    placeholder="أعد إدخال كلمة المرور"
                                                    required
                                                    className={`px-4 border rounded-lg py-3 text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38A3A5] focus:border-transparent focus:shadow-lg hover:shadow-md ${errors.confirmPassword ? 'border-red-500' : ''}`}
                                                />
                                                {errors.confirmPassword && (
                                                    <span className="text-red-500 text-sm">{errors.confirmPassword}</span>
                                                )}
                                            </motion.label>
                                        </div>
                                    )}

                                    {step === 4 && (
                                        <motion.div
                                            className="text-center py-8"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ duration: 0.5, type: "spring" }}
                                        >
                                            <Check className="w-24 h-24 text-green-500 mx-auto mb-4" />
                                            <p className="text-lg text-gray-600">جاري تحويلك إلى صفحة تسجيل الدخول...</p>
                                        </motion.div>
                                    )}

                                    {step < 4 && (
                                        <div className="flex gap-4 pt-2">
                                            {step > 1 && (
                                                <motion.button
                                                    type="button"
                                                    onClick={handleBack}
                                                    disabled={loading}
                                                    className="px-6 py-3 rounded-lg border-2 border-[#38A3A5] text-[#38A3A5] font-semibold text-base sm:text-lg transition-all duration-300 hover:bg-[#38A3A5] hover:text-white disabled:opacity-50"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.5 }}
                                                >
                                                    السابق
                                                </motion.button>
                                            )}

                                            <motion.button
                                                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px rgba(56, 163, 165, 0.3)" }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={handleSubmit}
                                                disabled={loading}
                                                className="flex-1 px-6 py-3 rounded-lg text-center bg-[#38A3A5] font-semibold text-white text-base sm:text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
                                                initial={{ opacity: 0, y: 20 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.5 }}
                                            >
                                                {loading ? 'جاري المعالجة...' : step === 3 ? 'تغيير كلمة المرور' : 'متابعة'}
                                            </motion.button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Image Container */}
                <motion.div
                    className="hidden lg:flex lg:w-1/2 items-center justify-center px-6"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                >
                    <motion.div 
                        className='w-full max-w-2xl rounded-xl relative bg-[#ABE4E0] flex items-center justify-center p-8 h-full min-h-[600px]'
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.img
                            src="/fogotImg.png"
                            className='w-full absolute bottom-0 h-auto max-w-md object-contain'
                            alt="Password reset illustration"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
                        />
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}
