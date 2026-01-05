import Image from 'next/image'
import React from 'react'

export default function About() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 px-6 sm:px-20 md:px-40 md:pr-60 py-10 md:py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
        <div className='flex flex-col md:flex-row gap-6 md:gap-0'>
            <div className='w-full md:w-[100%]'>
                <p className='text-xs sm:text-sm text-[#333333] font-[family-name:var(--font-inter)] bg-[#FF6B6B33] p-2 w-fit rounded-xl'>About</p>
            </div>
            <p className='w-full md:w-[50%] text-base sm:text-lg md:text-xl text-[#333333] font-[family-name:var(--font-inter)] font-semibold'>At Luma, dating isn&apos;t about endless swiping, it&apos;s about clarity, connection, and intention. Whether you&apos;re exploring meaningful conversations or looking for something real, Luma helps you connect with people who truly align with you.</p>
        </div>

        <div className='flex flex-col md:flex-row gap-8 md:gap-0 mt-6 md:mt-10 items-start md:items-end'>
            <div className='w-full md:w-[100%]'>
                <p className='text-[#333333B2] text-3xl sm:text-4xl font-semibold'>92<span className='text-[#FF6B6B]'>%</span></p>
                <p className='text-[#333333B2] text-sm sm:text-base'>Match Compatibility Rate</p>
            </div>

            <div className='w-full md:w-[50%] flex flex-col md:flex-row gap-6 md:gap-0 md:justify-between md:items-end'>
                <p className='text-[#333333B2] w-full md:w-[30%] font-semibold text-lg sm:text-xl'>Less Swiping,<br /> More Meaning</p>
                <p className='text-[#333333B2] w-full md:w-[60%] text-sm sm:text-base'>With intelligent matching, thoughtful profiles, and a calm, supportive experience, Luma creates space for genuine connections to grow naturally without pressure or noise.</p>
            </div>
        </div>

        <div className='mt-6 md:mt-10'>
            <Image src="/images/AboutImage.png" alt="Description of image" width={1440} height={300} className='w-full h-auto' />
        </div>
    </div>
  )
}
