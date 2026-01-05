import Image from 'next/image'
import React from 'react'

export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between min-h-screen px-6 sm:px-10 md:pl-40 md:pr-20 py-10 md:py-0">
        {/* Content */}
        <div className="w-full md:w-[30%] md:h-[70vh] flex flex-col gap-4 md:gap-6 relative z-10">
            <p className='font-[family-name:var(--font-manrope)] font-medium text-sm sm:text-base'>MEET WITH INTENTION</p>
            <p className='text-2xl sm:text-3xl md:text-4xl text-[#333333] font-[family-name:var(--font-inter)] font-medium leading-normal'>Real <span className='bg-[#FF6B6B4D] text-[#B74646] p-1 sm:p-2 rounded-xl'>Connections</span> Starts With Being Yourself</p>
            <p className='text-sm sm:text-base text-[#333333] font-[family-name:var(--font-inter)]'>Luma helps you meet people who value depth, honesty, and shared values, not just photos</p>
            <div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
            <button className='bg-[#B74646] text-white py-2 px-4 rounded-4xl text-sm sm:text-base'>Sign In</button>
            <button className='bg-[#B746460D] border-1 text-[#B74646] border-[#B74646] py-2 px-4 rounded-4xl text-sm sm:text-base'>Get Started</button>
        </div>

        {/* Active Users Section */}
        <div className='flex items-center gap-3 sm:gap-4 mt-6'>
            {/* User Avatars */}
            <div className='flex'>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden'>
                    <Image src="/images/User1.png" alt="User 1" width={48} height={48} className='object-cover' />
                </div>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden -ml-2 sm:-ml-3'>
                    <Image src="/images/User2.png" alt="User 2" width={48} height={48} className='object-cover' />
                </div>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden -ml-2 sm:-ml-3'>
                    <Image src="/images/User3.png" alt="User 3" width={48} height={48} className='object-cover' />
                </div>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden -ml-2 sm:-ml-3'>
                    <Image src="/images/User4.png" alt="User 4" width={48} height={48} className='object-cover' />
                </div>
                <div className='w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-300 overflow-hidden -ml-2 sm:-ml-3'>
                    <Image src="/images/User5.png" alt="User 5" width={48} height={48} className='object-cover' />
                </div>
            </div>

            {/* Text */}
            <div className='font-[family-name:var(--font-manrope)]'>
                <p className='text-2xl sm:text-3xl font-semibold text-[#333333]'>50K+</p>
                <p className='text-sm sm:text-base text-[#333333] font-medium'>Active Users</p>
            </div>
        </div>
        </div>

        {/* Image on the right */}
        <div className="hidden md:block relative md:w-[100%] md:h-screen md:mt-[-15%]">
            <Image 
                src="/images/HeroImage.png" 
                alt="Hero Image" 
                fill
                className="object-cover object-center"
                priority
            />
        </div>
    </div>
  )
}
