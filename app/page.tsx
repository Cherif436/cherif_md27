import React from 'react'
import Home from '@/components/Home/Home'
import About from '@/components/About/About'
import Experience from '@/components/Skill/Skill'
import Portfolio from '@/components/Portfolio/Portfolio'
import Services from '@/components/Service/Service'
import Contact from '@/components/Contact/Contact'
import Footer from '@/components/Footer/Footer'
import Stage from '@/components/Stage/Stage'
import Experiences from '@/components/Experiences/Experiences'


const page = () => {
  return (
    <div className=''>
      <Home />
      <About />
      <Stage />
      <Experiences />
      <Experience />
      <Portfolio />
      <Services />
      <Contact />
      <Footer />
    </div>
  )
}

export default page