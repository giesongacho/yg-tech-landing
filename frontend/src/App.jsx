import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Products from './components/Products'
import PisoWifi from './components/PisoWifi'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Products />
      <PisoWifi />
      <WhyChooseUs />
      <Testimonials />
      <Location />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  )
}

export default App
