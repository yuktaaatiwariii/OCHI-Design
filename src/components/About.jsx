import React from 'react'
import { motion } from 'framer-motion'
import { LuArrowUpRight } from "react-icons/lu";
import home from '../assets/home.jpg';



const About = () => {
  return (
    <div  className='w-full z-[100] py-20 px-20 bg-[#CDEA68] rounded-tr-3xl rounded-tl-3xl  ' >
      <h1 className='font-[Neue_Montreal] text-[3.5vw] leading-[3.5vw] tracking-tighter'>Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell prod­ucts, ex­plain com­plex ideas, and hire great peo­ple.</h1>
    
    <div className="w-full border-t-[2px] flex mt-20 border-[#a1b498] ">
<div className="w-1/2 ">
<h1 className='text-6xl mt-4'>Our approach:</h1>
<button className=' py-6 flex justify-center mt-5 w-[10vw] items-center h-2 bg-zinc-900 rounded-full text-white text-[1em] ' >Read More


<motion.div
  className="w-3 h-3 ml-6 mt-.5 flex justify-center items-center bg-zinc-100 rounded-full"
  whileHover={{ scale: 3 }}
   
>
   
       <motion.div
    initial={{ color: '#ffffff' }}
    whileHover={{ color: '#000000' }}
    transition={{ duration: 0.1 }}
  >
    <LuArrowUpRight className='text-xs'/>
  </motion.div>
       
      
    </motion.div>

</button>
</div> 
<div className="w-1/2 h-[54vh] rounded-2xl mt-8  ">
<img className='rounded-2xl ' src={home} alt="" />
</div>










    </div>
    
    </div>
  )
}

export default About
