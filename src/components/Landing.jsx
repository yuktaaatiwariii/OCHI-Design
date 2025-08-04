import { easeInOut, motion } from 'framer-motion';
import React from 'react'
import { FaArrowUp } from "react-icons/fa";


const Landing = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className='w-full h-screen bg-[#f3f2f2] pt-1 ' >
      <div className="textstructure mt-40 px-12">
{["WE CREATE","EYE OPENING","PRESENTATIONS"].map((item, index) =>{
    return ( <div className="masker">
        <div className="w-fit flex items-end overflow-hidden ">
            {index === 1 &&( <motion.div
            initial ={{width:0}}
            animate={{width:"8vw"}}
            transition={{ease:easeInOut , duration:1}}
           
            className=" mr-[1vw] w-[8vw] relative rounded-md h-[5.6vw] -top-[.8vw]  bg-red-500 "></motion.div>  )}
       



<h1 className=' -mt-[1.3vw] text-[9vw] leading-[0.9] tracking-[-0.02em] font-semibold  font-["Test_Founders_Grotesk_X_Condensed"] ' >{item}</h1>
</div>  </div>
    );
} )}
      </div>

<div className="flex justify-end -mt-[35vh] ">
      <div className="side h-[26vh] w-[6vh] font-semibold text-[2em] pl-2 bg-red-500  text-white">W.

<div className=" items-center py-3 justify-center">
     <p className="text-base py-1 capitalize -rotate-90 ">day</p>
<p className="text-base -mb-2 -rotate-90 ">the</p>
<p className="text-base py-2  -rotate-90 ">of</p>
     <p className="text-base  capitalize -rotate-90 ">site</p>
</div>   
      </div>
      </div>

<div className="border-t-2 border-zinc-700 mt-[30vh] flex justify-between items-center py-5 px-2  ">

{["For public and private companies","From the first pitch to IPO "].map((item, index) =>(
<p className='text-md font-light tracking-tighter  '>{item}</p>
))}
 
<div className="start flex items-center ">
    <div className="px-4 py-2 border-[1px] border-zinc-500 font-light rounded-full upppercase text-sm capitalize ">start the project</div>
<div className="w-10 h-10  border-[2px] flex items-center justify-center border-zinc-400 rounded-full"> <span className='rotate-[45deg]'><FaArrowUp /></span>
</div>

</div>


</div>

    </div>
  );
}


export default Landing
