import React, { useState } from 'react'
import featured_1 from '../assets/featured_1.png';
import featured_2 from '../assets/featured_2.png';
import featured_3 from '../assets/featured_3.png';
import featured_4 from '../assets/featured_4.png';

import { motion } from 'framer-motion';

const Featured = () => {


const [isHovering_one, setHovering_one] = useState(false);
const [isHovering_two, setHovering_two] = useState(false);
const [isHovering_three, setHovering_three] = useState(false);
const [isHovering_four, setHovering_four] = useState(false);



  return (
   <div className="w-full py-20">

<h1 className='font-[Neue_Montreal] tracking-tight text-7xl px-10 '>Featured projects</h1>
<div className="w-full px-10 border-b-2 pb-12 border-zinc-700 "> </div>

<div className="px-20">
<div className="cards w-full flex gap-10 mt-20">

  
<div onMouseEnter={()=>setHovering_one(true)} onMouseLeave={()=>setHovering_one(false)} className="cardcontainer w-[60%] h-[75vh] relative  ">
    <div className="card  rounded-lg w-full h-full  relative">
   <h1 className='absolute text-[#CdEA68] left-[99%] font-semibold  flex overflow-hidden -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tighter text-8xl  '>
   {"SALIENCE-LABS".split('').map((item,index)=> <motion.span 
    initial={{y:"100%"}}
    transition={{ease:"easeInOut", delay:index*.01}}
     animate={isHovering_one ? {y:"0"} : {y:"100%"}} key={index}
      className='inline-block translate-y-full'>{item}</motion.span>)}
   </h1>
        <img className="w-full h-full bg-cover rounded-lg "  src={featured_1} alt="" />
    </div>
</div>


<div  onMouseEnter={()=>setHovering_two(true)} onMouseLeave={()=>setHovering_two(false)} className="cardcontainer w-[60%] h-[75vh] relative  ">
    <div className="card  rounded-lg w-full h-full  relative">
   <h1 className='absolute  text-[#CdEA68] left-[1%] font-semibold overflow-hidden  flex -translate-x-1/2 top-1/2 -translate-y-1/2 leading-none tracking-tighter text-8xl  '>
   {"CARDBOARD SPACESHIP".split('').map((item,index)=> <motion.span 
   initial={{y:"100%"}}
    transition={{ ease:"easeInOut", delay:index*.01}}
     animate={isHovering_two ? {y:"0"} : {y:"100%"}}
    key={index} className='inline-block translate-y-full '>{item}</motion.span>)}
   </h1>
        <img className="w-full h-full bg-cover rounded-lg "  src={featured_2} alt="" />
    </div>
</div>
</div>


<div className="cards w-full flex gap-10 mt-20">

  
<div onMouseEnter={()=>setHovering_three(true)} onMouseLeave={()=>setHovering_three(false)} className="cardcontainer w-[60%] h-[75vh] relative  ">
    <div className="card  rounded-lg w-full h-full  relative">
   <h1 className='absolute text-[#CdEA68] left-[99%] font-semibold  flex overflow-hidden -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tighter text-8xl  '>
   {"AH2 & MATTHORN".split('').map((item,index)=> <motion.span 
    initial={{y:"100%"}}
    transition={{ease:"easeInOut", delay:index*.01}}
     animate={isHovering_three ? {y:"0"} : {y:"100%"}} key={index}
      className='inline-block translate-y-full'>{item}</motion.span>)}
   </h1>
        <img className="w-full h-full bg-cover rounded-lg "  src={featured_3} alt="" />
    </div>
</div>


<div  onMouseEnter={()=>setHovering_four(true)} onMouseLeave={()=>setHovering_four(false)} className="cardcontainer w-[60%] h-[75vh] relative  ">
    <div className="card  rounded-lg w-full h-full  relative">
   <h1 className='absolute  text-[#CdEA68] left-[1%] font-semibold overflow-hidden  flex -translate-x-1/2 top-1/2 -translate-y-1/2 leading-none tracking-tighter text-8xl  '>
   {"FYDE".split('').map((item,index)=> <motion.span 
   initial={{y:"100%"}}
    transition={{ ease:"easeInOut", delay:index*.01}}
     animate={isHovering_four ? {y:"0"} : {y:"100%"}}
    key={index} className='inline-block translate-y-full '>{item}</motion.span>)}
   </h1>
        <img className="w-full h-full bg-cover rounded-lg "  src={featured_4} alt="" />
    </div>
</div>
</div>



















</div>


<div className="flex justify-center">
<button className=' py-6 flex justify-center mt-5 w-[17vw] items-center h-2 bg-zinc-900 rounded-full text-white text-[1em] '>VIEW ALL CASE STUDIES
<div className="w-3 h-3 ml-6 mt-.5 flex justify-center items-center bg-zinc-100 rounded-full"></div></button>
</div>


</div>
  );
}

export default Featured
