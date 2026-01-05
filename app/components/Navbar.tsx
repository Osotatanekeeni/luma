import Image from 'next/image'
import React from 'react'

export default function Navbar() {
  return (
    <div className="font-[family-name:var(--font-manrope)] flex justify-between items-center py-10 px-40 z-50 relative">
        {/* Logo section */}
        <div className='flex items-center gap-2 '>
            <Image src="/images/Logo.png" alt="Logo" width={1440} height={1440} className='w-[24px] h-[24px]' />
            <p className='font-semibold'>LUMA</p>
        </div>

        {/* Nav links */}
        <div>
            <ul className='flex gap-20'>
                <li className='text-[#6F6A67] font-semibold'>About</li>
                <li className='text-[#6F6A67] font-semibold'>How It Works</li>
                <li className='text-[#6F6A67] font-semibold'>Safety</li>
            </ul>
        </div>

        {/* User actions */}
        <div className='flex gap-4'>
            <button className='bg-[#B74646] text-white py-2 px-4 rounded-4xl'>Sign In</button>
            <button className='bg-[#B746460D] border-1 text-[#B74646] border-[#B74646] py-2 px-4 rounded-4xl'>Get Started</button>
        </div>
    </div>
  )
}
