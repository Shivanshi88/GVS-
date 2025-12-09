import React from 'react'
import { servicesData } from '../assets/assets.js'

const Services = () => {
  return (
    <div id='services' className='py-20 bg-gray-100'>
      <div className='container mx-auto px-6 sm:px-12 md:px-24 lg:px-40'>

        <div className='text-center mb-16'>
          <h1 className='text-orange-600 text-xl font-bold'>
            How we can help you?
          </h1>

          <p className='text-blue-800 text-xl max-w-2xl mx-auto font-semibold'>
            General Car Maintenance & Repairs – All Round Care
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-12'>
          {
            servicesData.map((service) => {
              return (
                <div 
                  key={service.id}
                  className='rounded-xl p-12 border border-orange-500 flex flex-col items-center gap-6 hover:scale-105 transition duration-300 cursor-pointer bg-white'
                >
                  <img 
                    src={service.image}
                    alt={service.title}
                    className='w-40 h-40 object-cover rounded-lg'
                  />

                  <h2 className='text-xl font-bold text-gray-800'>
                    {service.title}
                  </h2>

                  <p className='text-gray-600 text-center'>
                    {service.desc}
                  </p>
                </div>
              )
            })
          }
        </div>

      </div>
    </div>
  )
}

export default Services
