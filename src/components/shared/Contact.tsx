'use client'

import React from 'react'
import Image from 'next/image'

const Contact = () => {
    return (
        <div dir='rtl' className='w-full flex flex-col justify-start items-center gap-8 sm:gap-12 lg:gap-16 xl:gap-24 2xl:min-h-screen px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-20 py-3 sm:py-4 lg:py-6 xl:py-8 2xl:py-10'>
            <div className='w-full pt-8 sm:pt-12 lg:pt-16 xl:pt-20 text-white rounded-xl lg:rounded-2xl flex flex-col lg:flex-row items-end justify-center gap-6 sm:gap-8 bg-[#38A3A5] px-6 sm:px-8 lg:px-12 2xl:px-16 relative overflow-hidden'>
                <div className="w-full lg:w-4/5 xl:w-2/3 2xl:w-1/2 flex flex-col gap-3 sm:gap-4 lg:gap-6 justify-start items-start text-center lg:text-right pb-4 lg:pb-8">
                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-bold leading-tight'>
                        يسرّنا تواصلك معنا!
                    </h1>
                    <p className='text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl opacity-80 font-light mb-2 sm:mb-4'>
                        التواصل هو أول خطوة لبناء تجربة تعليمية أفضل.
                    </p>
                    <div className='w-full my-6 sm:my-8 lg:my-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6'>
                        <label className='w-full text-right text-sm sm:text-base lg:text-lg 2xl:text-xl flex flex-col gap-2 sm:gap-3' htmlFor="name">
                            الاسم
                            <input
                                type="text"
                                placeholder="أدخل اسمك"
                                className="px-3 sm:px-4 border-b py-2 text-sm sm:text-base lg:text-lg text-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent hover:border-white/50 transform hover:scale-[1.02] bg-transparent"
                            />
                        </label>

                        <label className='w-full text-right text-sm sm:text-base lg:text-lg xl:text-xl flex flex-col gap-2 sm:gap-3' htmlFor="email">
                            البريد الإلكتروني
                            <input
                                type="email"
                                placeholder="أدخل بريدك الالكتروني"
                                className="px-3 sm:px-4 border-b py-2 text-sm sm:text-base lg:text-lg text-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent hover:border-white/50 transform hover:scale-[1.02] bg-transparent"
                            />
                        </label>
                        <label className='w-full text-right sm:col-span-2 text-base lg:text-lg xl:text-xl flex flex-col gap-2 sm:gap-3' htmlFor="message">
                            الرسالة
                            <textarea
                                placeholder="اكتب رسالة أو استفسار"
                                className="px-3 sm:px-4 border-b py-2 text-sm sm:text-base lg:text-lg text-gray-300 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent hover:border-white/50 transform hover:scale-[1.02] resize-none bg-transparent"
                                rows={1}
                            />
                        </label>
                    </div>
                    <button className='px-10 sm:px-6 lg:px-8 py-2 sm:py-3 mb-8 sm:mb-12 lg:mb-16 xl:mb-20 rounded-xl lg:rounded-2xl text-center bg-white font-semibold text-[#38A3A5] text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-300 hover:shadow-lg transform hover:scale-105 active:scale-95 self-start lg:self-auto'>
                        إرسال
                    </button>
                </div>
                <div className="hidden lg:flex relative items-end justify-center w-full lg:w-2/5 min-h-[200px] sm:min-h-[250px] lg:min-h-[300px]">
                    <div className='w-100 h-100 md:w-120 md:h-120 lg:w-150 lg:h-150 2xl:w-180 2xl:h-180 absolute bottom-0 right-0 lg:right-4 xl:right-2'>
                        <Image src="/contactImg.png" alt="اتصل بنا" fill className="object-contain object-bottom" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
