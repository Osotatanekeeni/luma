import React from 'react'

export default function Features() {
  return (
    <div >
        <div className="flex flex-col gap-6 md:gap-10 px-6 sm:px-20 md:px-40 md:pr-60 py-10 md:py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
            <div className='w-full md:w-[55%]'>
            <p className='text-[#333333] text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight'>At Luma, trust isn&apos;t treated as a feature</p>
        </div>

        <div className='w-full flex justify-start md:justify-end'>
            <p className='text-[#333333] text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight'>It&apos;s the foundation.</p>
        </div>

        <div className='w-full md:w-[80%]'>
            <p className='text-[#333333] text-base sm:text-lg md:text-xl'>Every profile, conversation, and interaction is designed to feel respectful, intentional, and secure. We believe meaningful connections can only grow when people feel safe being themselves.</p>
        </div>
        </div>


        <div className='border-1 border-[#FF6B6B] flex flex-col md:flex-row'>
            <div className='w-full md:w-[35%] p-6 sm:p-10 md:p-20 md:px-40 border-b-1 md:border-b-0 md:border-r-1 border-[#FF6B6B] bg-white'>
                <p className='text-[#333333] text-lg sm:text-xl font-medium mb-2'>Verified profiles</p>
                <p className='text-[#333333] text-sm sm:text-base'>Thoughtful verification helps ensure people are real and intentional.</p>
            </div>
            <div className='w-full md:w-[30%] p-6 sm:p-10 md:p-20 border-b-1 md:border-b-0 md:border-r-1 border-[#FF6B6B] bg-white'>
                <p className='text-[#333333] text-lg sm:text-xl font-medium mb-2'>Privacy-first design</p>
                <p className='text-[#333333] text-sm sm:text-base'>You stay in control of what you share and who sees it</p>
            </div>
            <div className='w-full md:w-[35%] p-6 sm:p-10 md:p-20 md:px-40 bg-white'>
                <p className='text-[#333333] text-lg sm:text-xl font-medium mb-2'>Respectful conversations</p>
                <p className='text-[#333333] text-sm sm:text-base'>Built-in tools help keep interactions calm, safe, and human</p>
            </div>
        </div>
    </div>
  )
}
