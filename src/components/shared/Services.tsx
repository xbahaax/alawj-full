'use client'

import React from 'react'
import Image from 'next/image'
import Title from './Title'

interface ServiceProps {
  image: string
  title: string
  description: string
}

const Service = ({ image, title, description }: ServiceProps) => {
    return (
        <div className='w-full text-center flex rounded-2xl border bg-white py-6 px-6 lg:px-10 flex-col justify-center items-center gap-4 sm:gap-6 lg:gap-8'>
            <Image src={image} alt={title} width={120} height={120} className='w-20 h-20 sm:w-24 sm:h-24 lg:w-30 lg:h-30 object-cover' />
            <h2 className='text-lg sm:text-xl lg:text-2xl w-full font-bold leading-tight'>{title}</h2>
            <p className='w-full text-sm sm:text-base lg:text-xl 2xl:text-2xl text-gray-600 leading-relaxed'>{description}</p>
        </div>
    )
}

const Services = () => {
    const servicesData = [
        {
            image: '/kh1.png',
            title: "دروس و تتبع للتلاميذ",
            description: "نوفّر دروسًا مخصّصة مع متابعة دقيقة لمسار كل تلميذ، عبر نظام تصاعدي مبتكر يحفّزه على التقدّم خطوة بخطوة."
        },
        {
            image: '/kh2.png',
            title: "دعم الأساتذة",
            description: "نمنح الأساتذة فضاءً مخصصًا لمشاركة محتواهم التعليمي في مختلف المجالات، مع أدوات حديثة تسهّل الفهم للطلاب."
        },
        {
            image: '/kh3.png',
            title: "دعم الأطوار الثلاثة",
            description: "نوفّر دروسًا ودعمًا متكاملًا المراحل: متوسط، ثانوي، وجامعي، بما يضمن مواكبة مستمرة وتحصيلًا علميًا راسخًا."
        }
    ]

    return (
        <div dir='rtl' className='w-full relative flex flex-col justify-start items-center gap-8 sm:gap-12 lg:gap-16 xl:gap-24 min-h-[60vh] px-4 sm:px-6 lg:px-8 xl:px-30 py-6 sm:py-8 lg:py-10'>
            <Title text={'الخدمات'} />
            
            {/* Mobile: Single column, Tablet: 2 columns, Desktop: 3 columns */}
            <div className='w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 lg:gap-8'>
                {servicesData.map((service, index) => (
                    <Service key={index} {...service} />
                ))}
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-32 sm:-bottom-46 left-4 sm:left-6 w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 lg:w-40 lg:h-40 hidden sm:block">
                <Image src="/Team.png" alt="" fill className="object-contain" />
            </div>
        </div>
    )
}

export default Services
