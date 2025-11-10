import React from 'react'
import Banner from '../components/Banner'
import PopularCoffe from '../components/PopularCoffe'
export default function Home() {
  return (
    <div className='h-auto w-full mx-auto'>
        <div className='font-montserrat'>
           
              {/* Hero Section */}
           <Banner/>

           {/* // Popular Products */}
           <PopularCoffe/>
        </div>

    </div>
  )
}
