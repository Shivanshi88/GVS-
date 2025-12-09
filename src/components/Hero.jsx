import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6"
import assets from '../assets/assets.js'

const Hero = () => {
    return (
        <div className='w-full min-h-screen flex items-center bg-gradient-to-r from-blue-50 to-orange-50 pt-32'>

            <div className='container mx-auto px-6'>

                {/* Small Tag Line */}
                <div className='flex items-center gap-2 border border-orange-400/60 
        rounded-full pl-2 pr-4 py-2 w-fit text-xs md:text-sm mb-8'>
                    <span className='bg-orange-500 text-white px-3 py-1 rounded-full text-xs'>
                        NEW
                    </span>
                    <span className='text-blue-700 font-medium'>
                        Trusted Car Service in Your City
                    </span>
                </div>

                {/* Main Content */}
                <div className='grid md:grid-cols-2 gap-12 items-center'>

                    {/*  Left Text */}
                    <div>
                        <h1 className='text-4xl md:text-6xl font-bold text-blue-800 leading-tight'>
                            Best Car Care <br />
                            <span className='text-orange-500'>At GVS Garage</span>
                        </h1>

                        <p className='mt-6 text-gray-600 max-w-lg'>
                            We provide complete car service solutions including washing,
                            repairing, alignment, and cashless insurance support.
                        </p>

                        {/* CTA Buttons */}
                        <div className='mt-8 flex gap-4'>
                            <button className='bg-orange-600 text-white px-6 py-3 rounded-full font-semibold 
              flex items-center gap-2 hover:bg-blue-700 transition-all group'>
                                Book Service
                                <FaArrowRightLong className='group-hover:translate-x-1 transition' />
                            </button>

                            <button className='border border-blue-700 text-blue-700 px-6 py-3 rounded-full font-semibold 
              hover:bg-blue-700 hover:text-white transition'>
                                Contact Us
                            </button>
                        </div>
                    </div>

                    {/*  Right Image Placeholder */}
                    <div className='w-full h-[300px] md:h-[400px] rounded-2xl bg-orange-100 flex items-center justify-center'>
                        <span className='text-orange-600 font-semibold'>
                            <img
                                src={assets.img2}
                                alt="GVS Garage"
                                className="w-full h-full object-cover rounded-2xl"
                            />

                        </span>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Hero
