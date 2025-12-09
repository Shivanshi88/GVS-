import React from 'react'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Services from '../components/Services'
import Contact from '../components/Contact'
const Home = () => {
  return (
    <div>
      <Hero/>
      <Services/>
      <Contact/>
        <Footer/>
    </div>
  )
}

export default Home