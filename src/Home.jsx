import React from 'react'
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import Marquee from './components/Marquee';
import About from './components/About';
import Eyes from './components/Eyes';
import Featured from './components/Featured';
import Card from './components/Card';
import Footer from './components/Footer';
import Start from './components/Start';









const Home = () => {
  return (
        <div className='w-full min-h-screen bg-[#f3f2f2] text-black'>
   
    <Navbar />
    <Landing />
    <Marquee />
    <About/>
    <Eyes/>
    <Featured/>
    <Card/>
    <Start/>
    <Footer/>
   
    </div>
  )
}

export default Home

