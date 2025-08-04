import { motion } from 'framer-motion'
import React from 'react'

const Marquee = () => {
  return (

    <div data-scroll data-scroll-section data-scroll-speed=".1" className="w-full bg-[#004D43] rounded-3xl -mt-20 py-20 overflow-hidden">
  <div className="relative whitespace-nowrap border-y-2 border-zinc-300">
    <motion.div
      className="flex "
      initial={{ x: 0 }}
      animate={{ x: "-100%" }}
      transition={{ ease: "linear", repeat: Infinity, duration: 10 }}
    >
     
      <h1 className='uppercase text-[25vw] mr-20 text-white leading-none font-["Test_Founders_Grotesk_X_Condensed"] font-semibold'>
        we are ochi
      </h1>
      <h1 className='uppercase text-[25vw] mr-20 text-white leading-none font-["Test_Founders_Grotesk_X_Condensed"] font-semibold'>
        we are ochi
      </h1>
      <h1 className='uppercase text-[25vw] mr-20 text-white leading-none font-["Test_Founders_Grotesk_X_Condensed"] font-semibold'>
        we are ochi
      </h1>

    </motion.div>
  </div>
</div>

  )
}

export default Marquee
 motion