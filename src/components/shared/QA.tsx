'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Title from './Title'
import { FaChevronDown } from 'react-icons/fa'

interface FAQ {
    question: string
    answer: string
}

const QA = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    const faqs: FAQ[] = [
        {
            question: "ما هي طبيعة الدروس التي تقدمونها؟",
            answer: "نقدم دروساً تفاعلية شاملة تغطي جميع المناهج الدراسية بطريقة مبسطة ومفهومة. دروسنا مصممة خصيصاً لتناسب احتياجات الطلاب المختلفة وتساعدهم على تحقيق أفضل النتائج الأكاديمية."
        },
        {
            question: "كيف يمكنني الاشتراك في الأوج؟",
            answer: "يمكنك الاشتراك بسهولة من خلال موقعنا الإلكتروني. اختر الباقة التي تناسبك، أدخل بياناتك الأساسية، وأكمل عملية الدفع. ستحصل على إمكانية الوصول الفوري لجميع الدروس."
        },
        {
            question: "هل يمكنني مشاهدة الدروس في أي وقت؟",
            answer: "نعم، يمكنك الوصول إلى جميع الدروس على مدار الساعة طوال أيام الأسبوع. منصتنا متاحة 24/7 مما يتيح لك التعلم وفقاً لجدولك الشخصي وفي الوقت المناسب لك."
        },
        {
            question: "هل الدروس مباشرة أو مسجلة؟",
            answer: "نوفر كلا النوعين! لدينا دروس مسجلة عالية الجودة يمكنك مراجعتها في أي وقت، بالإضافة إلى جلسات مباشرة أسبوعية للتفاعل المباشر مع المدرسين والإجابة على استفساراتك."
        },
        {
            question: "هل يمكن استرجاع المبلغ بعد الدفع؟",
            answer: "نعم، نوفر ضمان استرداد المبلغ خلال أول 14 يوماً من الاشتراك إذا لم تكن راضياً عن الخدمة. نحن واثقون من جودة محتوانا ونريدك أن تكون مطمئناً تماماً لقرار الاشتراك."
        }
    ]

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <div dir='rtl' className='w-full my-20 relative flex flex-col justify-start items-center gap-12 sm:gap-16 lg:gap-24 min-h-[60vh] px-4 sm:px-6 lg:px-8 xl:px-30 py-6 sm:py-8 lg:py-10'>
            <Title text={'الأسئلة الشائعة'} />

            <div className='w-full flex flex-col gap-4'>
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className='bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100'
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className='w-full px-6 sm:px-8 py-4 sm:py-6 text-right flex justify-between items-center transition-colors duration-200 group'
                        >
                            <span className='text-base sm:text-lg lg:text-xl font-semibold text-gray-800 text-right flex-1 pr-4'>
                                {faq.question}
                            </span>
                            <div className={`flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#38A3A5] flex items-center justify-center transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'
                                }`}>
                                <FaChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                            </div>
                        </button>

                        <div className={`transition-all duration-300 ease-in-out ${openIndex === index
                                ? 'max-h-96 opacity-100'
                                : 'max-h-0 opacity-0'
                            } overflow-hidden`}>
                            <div className='px-6 sm:px-8 pb-4 sm:pb-6'>
                                <div className='w-full h-px bg-gradient-to-r from-[#38A3A5] via-gray-200 to-transparent mb-4'></div>
                                <p className='text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed text-right'>
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="absolute -bottom-32 left-4 w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
            <div className="absolute -top-16 right-6 w-20 h-20 sm:w-32 sm:h-32 lg:w-40 lg:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
        </div>
    )
}

export default QA
