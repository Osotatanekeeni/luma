'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0)
    
    const testimonials = [
        {
            name: "Amara, 26",
            role: "Fashion Designer",
            feedback: "Luma feels different. It doesn't rush you, and it doesn't overwhelm you. I felt comfortable being myself, and the conversations felt real",
            image: "/images/TestimonialUser1.png"
        },
        {
            name: "Sandy, 28",
            role: "Hair Stylist",
            feedback: "Most dating apps feel loud. Luma feels quiet in the best way. It gave me space to connect without pressure",
            image: "/images/TestimonialUser2.png"
        },
        {
            name: "Liam, 39",
            role: "Software Developer",
            feedback: "I liked that Luma didn't feel rushed. The matches made sense, and the conversations felt thoughtful instead of forced.",
            image: "/images/TestimonialUser3.png"
        },
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
        }, 1000)

        return () => clearInterval(interval)
    }, [testimonials.length])

  return (
    <div className="flex flex-col px-6 sm:px-20 md:px-40 md:pr-60 py-10 md:py-20 bg-[#FFF8F4] font-[family-name:var(--font-inter)]">
        <div className='flex justify-end'>
            <div className='border-b-1 border-b-[#333333] p-2 pb-7 mb-6 md:mb-10 flex justify-end w-full md:w-[70%]'>
                <p className='text-xs sm:text-sm text-[#333333] font-[family-name:var(--font-inter)] bg-[#FF6B6B33] p-2 w-fit rounded-xl'>Testimonials</p>
            </div>
        </div>

        <div className='mb-4'>
            <Image src="/images/OpenQuote.png" alt="Open Quote" width={30} height={30} className='md:w-[40px] md:h-[40px]' />
        </div>
        <div className='border-1 border-[#FF6B6B] p-6 md:p-12 relative'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8'>
                <div className='flex-1 order-2 md:order-1'>
                    <p className='text-lg sm:text-xl md:text-2xl text-[#333333] leading-relaxed mb-6 md:mb-8'>
                        {testimonials[currentIndex].feedback}
                    </p>

                    <div>
                        <p className='text-[#DC2828] font-semibold text-base md:text-lg'>{testimonials[currentIndex].name}</p>
                        <p className='text-[#333333] text-sm md:text-base'>{testimonials[currentIndex].role}</p>
                    </div>
                </div>

                <div className='relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden flex-shrink-0 order-1 md:order-2'>
                    <Image 
                        src={testimonials[currentIndex].image}
                        alt={testimonials[currentIndex].name} 
                        fill
                        className='object-cover'
                    />
                </div>
            </div>
        </div>
        <div className='flex justify-end mt-4'>
            <Image src="/images/CloseQuote.png" alt="Close Quote" width={30} height={30} className='md:w-[40px] md:h-[40px]' />
        </div>

        <div className='flex justify-center gap-3 mt-6'>
            {testimonials.map((_, index) => (
                <div 
                    key={index}
                    className={`w-3 h-3 rounded-full ${
                        index === currentIndex ? 'bg-[#FF6B6B]' : 'bg-gray-300'
                    }`}
                ></div>
            ))}
        </div>
    </div>
  )
}
