import Image from 'next/image'
import React from 'react'

export default function About() {
  return (
    <div className="flex flex-col gap-10 px-40 pr-60 py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
        <div className='flex flex-row'>
            <div className='w-[100%]'>
                <p className='text-sm text-[#333333] font-[family-name:var(--font-inter)] bg-[#FF6B6B33] p-2 w-fit rounded-xl'>About</p>
            </div>
            <p className='w-[50%] text-xl text-[#333333] font-[family-name:var(--font-inter)] font-semibold'>At Luma, dating isn&apos;t about endless swiping, it&apos;s about clarity, connection, and intention. Whether you&apos;re exploring meaningful conversations or looking for something real, Luma helps you connect with people who truly align with you.</p>
        </div>

        <div className='flex flex-row mt-10 items-end'>
            <div className='w-[100%]'>
                <p className='text-[#333333B2] text-4xl font-semibold'>92<span className='text-[#FF6B6B]'>%</span></p>
                <p className='text-[#333333B2]'>Match Compatibility Rate</p>
            </div>

            <div className='w-[50%] flex flex-row justify-between items-end'>
                <p className='text-[#333333B2] w-[30%] font-semibold'>Less Swiping,<br /> More Meaning</p>
                <p className='text-[#333333B2] w-[60%]'>With intelligent matching, thoughtful profiles, and a calm, supportive experience, Luma creates space for genuine connections to grow naturally without pressure or noise.</p>
            </div>
        </div>

        <div className='mt-10'>
            <Image src="/images/AboutImage.png" alt="Description of image" width={1440} height={300} />
        </div>
    </div>
  )
}
