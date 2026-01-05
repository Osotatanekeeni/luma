import Image from 'next/image'
import React from 'react'

export default function Navbar() {
  return (
    <div className="font-[family-name:var(--font-manrope)] flex justify-between items-center py-4 sm:py-6 md:py-10 px-6 sm:px-10 md:px-40 z-50 relative">
        {/* Logo section */}
        <div className='flex items-center gap-2 '>
            <Image src="/images/Logo.png" alt="Logo" width={1440} height={1440} className='w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]' />
            <p className='font-semibold text-sm sm:text-base'>LUMA</p>
        </div>

        {/* Nav links */}
        <div className='hidden md:block'>
            <ul className='flex gap-8 lg:gap-20'>
                <li className='text-[#6F6A67] font-semibold text-sm lg:text-base'>About</li>
                <li className='text-[#6F6A67] font-semibold text-sm lg:text-base'>How It Works</li>
                <li className='text-[#6F6A67] font-semibold text-sm lg:text-base'>Safety</li>
            </ul>
        </div>

        {/* User actions */}
        <div className='flex gap-2 sm:gap-4'>
            <button className='bg-[#B74646] text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-4xl text-xs sm:text-sm md:text-base'>Sign In</button>
            <button className='bg-[#B746460D] border-1 text-[#B74646] border-[#B74646] py-1.5 sm:py-2 px-3 sm:px-4 rounded-4xl text-xs sm:text-sm md:text-base'>Get Started</button>
        </div>
    </div>
  )
}
