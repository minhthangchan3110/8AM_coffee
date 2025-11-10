import React from 'react'

export default function Card({ image, name, price }) {
  return (
    <div className='flex flex-col items-center gap-4'>
      <img src={image} alt={name} />
      <div className='font-montserrat font-semibold'>{name}</div>
      <div>{price}</div>
    </div>
  )
}
