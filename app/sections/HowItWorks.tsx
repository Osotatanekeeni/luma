import Image from 'next/image'
import React from 'react'

export default function HowItWorks() {
  return (
    <div className="flex flex-col gap-6 md:gap-10 px-6 sm:px-20 md:px-40 md:pr-60 py-10 md:py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
        <div className='flex justify-end'>
            <div className='border-b-1 border-b-[#333333] p-2 pb-7 mb-6 md:mb-10 flex justify-end w-full md:w-[70%]'>
                <p className='text-xs sm:text-sm text-[#333333] font-[family-name:var(--font-inter)] bg-[#FF6B6B33] p-2 w-fit rounded-xl'>How It Works</p>
            </div>
        </div>

        <div className='w-full md:w-[50%] lg:w-[30%]'>
            <p className='text-[#333333] text-base sm:text-lg'>Luma is designed to make meaningful connections feel natural, not forced. Here&apos;s how it works</p>
        </div>

        <div className='flex flex-col md:flex-row justify-between gap-8 md:gap-4 mt-6 md:mt-10'>
            <div className='w-full md:w-[30%]'>
                <Image src="/images/CreateProfile.png" alt="How It Works Image" width={1440} height={300} className='w-full h-auto' />
            </div>
            <div className='w-full md:w-[30%] md:mt-40'>
                <Image src="/images/DiscoverMatches.png" alt="How It Works Image" width={1440} height={300} className='w-full h-auto' />
            </div>
            <div className='w-full md:w-[30%]'>
                <Image src="/images/StartConversations.png" alt="How It Works Image" width={1440} height={300} className='w-full h-auto' />
            </div>
        </div>
    </div>
  )
}
