import React, { useEffect, useRef, useState } from 'react'
import { FaBars, FaTimes } from "react-icons/fa"
import { FaArrowRightLong } from "react-icons/fa6"
import { Link } from "react-router-dom"  
import gsap from 'gsap'

const Navbar = () => {

  const navRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -80,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    })
  }, [])

  return (
    <div 
      ref={navRef}
      className='w-full fixed top-0 z-50 backdrop-blur-2xl bg-white/80 shadow-md'
    >
      <div className='flex items-center justify-between px-6 py-4 sm:px-12 md:px-24 lg:px-40'>

        {/* LOGO */}
        <Link to="/" className='flex items-center gap-2'>
          <span className='font-bold text-xl text-blue-700'>
            GVS <span className='text-orange-500'>GARAGE</span>
          </span>
          <div className='w-3 h-3 bg-orange-500 rounded-full animate-pulse'></div>
        </Link>

        {/* ✅ DESKTOP MENU */}
        <div className='hidden md:flex gap-8 text-blue-700 font-medium'>
          <Link to="/" className='hover:text-orange-500 hover:scale-110 transition'>Home</Link>
          <Link to="/contact" className='hover:text-orange-500 hover:scale-110 transition'>About</Link>
          <Link to="/services" className='hover:text-orange-500 hover:scale-110 transition'>Services</Link>
          <Link to="/contact" className='hover:text-orange-500 hover:scale-110 transition'>Contact</Link>
        </div>

        {/* ✅ DESKTOP BUTTON */}
        <div className='hidden md:flex'>
          <Link 
            to="/contact"
            className='bg-orange-600 text-white px-5 py-2 rounded-full font-semibold 
            flex items-center gap-2 
            hover:bg-blue-700 hover:scale-105 
            transition-all duration-300 
            group'
          >
            Book Now 
            <FaArrowRightLong className='group-hover:translate-x-1 transition-transform duration-300' />
          </Link>
        </div>

        {/*  HAMBURGER ICON (MOBILE) */}
        <div className='md:hidden text-2xl text-blue-700' onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/*  MOBILE MENU */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 
        ${isOpen ? "max-h-96" : "max-h-0"}`}
      >
        <div className='flex flex-col items-center gap-6 py-6 bg-white text-blue-700 font-medium'>

          <Link to="/" onClick={() => setIsOpen(false)} className='hover:text-orange-500 transition'>Home</Link>

          <Link to="/contact" onClick={() => setIsOpen(false)} className='hover:text-orange-500 transition'>About</Link>

          <Link to="/services" onClick={() => setIsOpen(false)} className='hover:text-orange-500 transition'>Services</Link>

          <Link to="/contact" onClick={() => setIsOpen(false)} className='hover:text-orange-500 transition'>Contact</Link>

          <Link 
            to="/contact"
            onClick={() => setIsOpen(false)}
            className='bg-orange-600 text-white px-6 py-2 rounded-full font-semibold 
            flex items-center gap-2 
            hover:bg-blue-700 transition'
          >
            Book Now 
            <FaArrowRightLong />
          </Link>
        </div>
      </div>

    </div>
  )
}

export default Navbar
