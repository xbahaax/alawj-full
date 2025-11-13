'use client'

import React from 'react'

interface ContainerProps {
  number: string
  text: string
  index: number
}

const Container = ({ number, text, index }: ContainerProps) => { 
  return (
    <div className={`flex flex-col-reverse items-center justify-center gap-1 sm:gap-2 bg-white ${index !== 0 ? 'sm:border-l border-[#38A3A5]' : ''} ${index !== 0 ? 'border-t sm:border-t-0 border-[#38A3A5]' : ''} px-2 sm:px-4 w-full py-3 sm:py-0`}>
      <p className="text-xl md:text-2xl lg:text-3xl 2xl:text-4xl text-center leading-tight">{text}</p>
      <h2 className="text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl font-bold text-[#38A3A5]">{number}</h2>
    </div>
  )
}

const Numbers = () => {
  const stats = [
    { number: "+17", text: 'نتائج مبهرة' },
    { number: "+200", text: 'طالب مسجل' },
    { number: "+50", text: 'أستاذ محترف' },
    { number: "+25", text: 'درس مميز' }
  ]

  return (
    <div className='w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-30 py-6 sm:py-8 lg:py-10'>
      <div className='flex flex-col sm:flex-row w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-10 py-6 sm:py-8 bg-white border rounded-2xl gap-4 sm:gap-2 lg:gap-4'>
        {stats.map((item, index) => (
          <Container key={index} index={index} number={item.number} text={item.text} />
        ))}
      </div>
    </div>
  )
}

export default Numbers
