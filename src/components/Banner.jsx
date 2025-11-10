import React from 'react'
import image1 from '../assets/img1.png'
export default function Banner() {
  return (
        <section className='bg-orange-50 '>
            <div className='max-w-[1250px] mx-auto flex justify-between items-center py-20'>
                <div className='flex flex-col gap-4'>
                    <p className=' font-bold'>WELCOME TO</p>
                    <h1 className='text-8xl font-bold text-orange-600 mb-4'>8:AM COFFEE</h1>
                    <p className='text-2xl'>We roast and serve <br /> <span className='italic'>specialty coffee in</span>     <br />Hanoi, Vietnam.</p>
                </div>
                <div>
                    <img src={image1} alt="" className=' h-[380px]' />
                </div>            
            </div>
        </section>
    )
}
