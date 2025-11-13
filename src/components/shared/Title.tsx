'use client'

import React from 'react'

interface TitleProps {
  text: string
}

const Title = ({ text }: TitleProps) => {
    return (
        <div className='w-full mt-10 flex items-center justify-center gap-2 sm:gap-4'>
            <hr className='border w-full' />
            <h1 className='text-2xl sm:text-3xl lg:text-4xl whitespace-nowrap px-2 sm:px-4 text-center font-bold'>{text}</h1>
            <hr className='border w-full' />
        </div>
    )
}

export default Title
