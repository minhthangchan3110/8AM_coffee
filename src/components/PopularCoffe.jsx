import React from 'react'
import banner1 from '../assets/banner1.png'
import img3 from '../assets/img3.png'
import Card from './Card'

export default function PopularCoffee() {
  const coffeeList = [
    { id: 1, name: 'Espresso', price: '30.000đ', image: img3 },
    { id: 2, name: 'Latte', price: '35.000đ', image: img3 },
    { id: 3, name: 'Cappuccino', price: '40.000đ', image: img3 },
    { id: 4, name: 'Mocha', price: '38.000đ', image: img3 },
    { id: 5, name: 'Americano', price: '32.000đ', image: img3 },
    { id: 6, name: 'Macchiato', price: '36.000đ', image: img3 },
  ]

  return (
    <section className="max-w-[1250px] mx-auto py-4">
      <h3 className="font-semibold text-2xl font-montserrat pb-4">Popular Coffee</h3>
      <div className="grid grid-cols-4 grid-rows-2 gap-4">
        <div className="row-span-2 bg-yellow-400 flex items-center justify-center">
          <img src={banner1} alt="banner" />
        </div>
        {coffeeList.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-center shadow-lg rounded-lg hover:scale-105 transition-transform duration-300"
          >
            <Card {...item} />
          </div>
        ))}
      </div>
    </section>
  )
}
