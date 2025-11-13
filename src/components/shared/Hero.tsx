'use client'

import React from 'react'
import Image from 'next/image'

const Hero = () => {
    return (
        <div dir='rtl' className='relative w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-20 min-h-screen flex items-center justify-center overflow-hidden bg-back'>
           
            <div className='relative z-10 w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 py-40 lg:py-20'>
                {/* Image Section */}
                <div className='w-full lg:w-1/2 flex justify-center lg:justify-start items-center order-2 lg:order-1'>
                    <div className="relative group">
                        <div className="relative rounded-2xl p-2 sm:p-4 transform hover:scale-105 transition-all duration-500">
                            <Image
                                src='/imgHero.png'
                                alt="بيئة تعليمية ملهمة"
                                width={600}
                                height={600}
                                className="object-cover rounded-xl w-full h-auto max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl mx-auto transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className='w-full lg:w-1/2 flex flex-col items-center lg:items-start justify-center gap-6 sm:gap-8 order-1 lg:order-2'>
                    <div className='space-y-4 sm:space-y-6 w-full'>
                        <h1 className='text-5xl 2xl:text-6xl font-bold text-gray-800 leading-tight text-center lg:text-right max-w-full lg:max-w-4xl'>
                            بيئة تعليمية آمنة,
                            {" "}رحلة تعليمية ملهمة نحو{" "}
                            <span className="bg-[#38A3A5] inline bg-clip-text text-transparent">
                                التفوق
                            </span>
                            {" "}و{" "}
                            <span className="bg-[#38A3A5] inline bg-clip-text text-transparent">
                                الابتكار
                            </span>
                        </h1>

                        <p className='text-base sm:text-lg md:text-xl 2xl:text-2xl text-[#717171] leading-relaxed max-w-full lg:max-w-2xl text-center lg:text-right'>
                            تسعى مدرستنا لإطلاق العنان لخيال الطلبة وتنمية إبداعهم، من خلال بيئة تعليمية محفزة تعتمد على أساليب مبتكرة. نؤمن بأن كل طالب يمتلك موهبة فريدة تستحق الاكتشاف والرعاية. معنا، يتحول التعلم إلى رحلة ممتعة.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2 sm:pt-4 w-full justify-center lg:justify-start">
                            <button className='px-6 sm:px-8 py-3 sm:py-4 items-center justify-center text-lg border-2 bg-[#38A3A5] text-[#fff] font-semibold rounded-xl transition-all duration-300 hover:bg-[#fff] hover:text-[#38A3A5] hover:shadow-lg transform hover:scale-105 w-full sm:w-auto'>
                                معرفة المزيد
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-10 sm:top-14 2xl:top-20 right-4 sm:right-10 lg:right-20 w-20 h-20 sm:w-32 sm:h-32 lg:w-36 lg:h-36 2xl:w-40 2xl:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
            <div className="absolute bottom-2 -left-6 sm:-left-8 lg:-left-12 w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
        </div>
    )
}

export default Hero
