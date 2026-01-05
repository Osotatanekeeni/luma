import React from 'react'

export default function Features() {
  return (
    <div >
        <div className="flex flex-col gap-10 px-40 pr-60 py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
            <div className='w-[55%]'>
            <p className='text-[#333333] text-6xl'>At Luma, trust isn&apos;t treated as a feature</p>
        </div>

        <div className='w-full flex justify-end'>
            <p className='text-[#333333] text-6xl'>It&apos;s the foundation.</p>
        </div>

        <div className='w-[80%]'>
            <p className='text-[#333333] text-xl'>Every profile, conversation, and interaction is designed to feel respectful, intentional, and secure. We believe meaningful connections can only grow when people feel safe being themselves.</p>
        </div>
        </div>


        <div className='border-1 border-[#FF6B6B] flex'>
            <div className='w-[35%] p-20 px-40 border-r-1 border-r-[#FF6B6B] bg-white'>
                <p className='text-[#333333] text-xl font-medium'>Verified profiles</p>
                <p className='text-[#333333] text-base'>Thoughtful verification helps ensure people are real and intentional.</p>
            </div>
            <div className='w-[30%] p-20 border-r-1 border-r-[#FF6B6B] bg-white'>
                <p className='text-[#333333] text-xl font-medium'>Privacy-first design</p>
                <p className='text-[#333333] text-base'>You stay in control of what you share and who sees it</p>
            </div>
            <div className='w-[35%] p-20 px-40 bg-white'>
                <p className='text-[#333333] text-xl font-medium'>Respectful conversations</p>
                <p className='text-[#333333] text-base'>Built-in tools help keep interactions calm, safe, and human</p>
            </div>
        </div>
    </div>
  )
}
