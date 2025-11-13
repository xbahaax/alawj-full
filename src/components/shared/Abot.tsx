'use client'

import React from 'react'
import Image from 'next/image'
import Title from './Title'

const Abot = () => {
    return (
        <div dir='rtl' className='w-full relative flex flex-col justify-start items-center gap-12 sm:gap-16 lg:gap-24 min-h-[60vh] px-4 sm:px-6 lg:px-8 xl:px-30 py-6 sm:py-8 lg:py-10'>
            <Title text={'من نحن ؟'} />
            <div className='w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12'>
                <div className="w-full lg:w-3/5 text-base sm:text-lg md:text-xl lg:text-2xl font-light flex flex-col gap-3 sm:gap-4 justify-center items-start text-center lg:text-right">
                    <span>
                        الأوج هي مدرسة تهدف لاعادة رسم ملامح دروس الدعم الخصوصية بأسلوب فريد وتقنية حديثة وتجنب الطرق التقليدية في التعليم, مما يخلق طريقا للطلاب يبلغون فيه قمة الطموح,
                    </span>
                    <span>
                        نوفر بيئة تعليمية ديناميكية تمنح الطالب مساحة للتعبير عن أفكاره واستكشاف قدراته الحقيقية. نستخدم أحدث الوسائل التقنية لشرح المفاهيم بطرق مرئية وعملية، مما يجعل الفهم أسرع وأعمق.
                    </span>
                    <span>
                        معنا، لا يقتصر النجاح على تحصيل الدرجات فحسب، بل يمتد ليصنع شخصية واثقة وطموحة قادرة على الوصول إلى القمة.
                    </span>
                </div>
                <div className="flex items-center justify-center lg:justify-end w-full lg:w-2/5">
                    <Image 
                        src='/abotImg.png' 
                        alt="من نحن"
                        width={480} 
                        height={480}
                        className='w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 xl:w-120 xl:h-120 rounded' 
                    />
                </div>
            </div>
            <div className="absolute -bottom-36 right-6 w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
        </div>
    )
}

export default Abot
