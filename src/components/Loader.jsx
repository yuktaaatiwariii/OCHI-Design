import React from 'react';
import App from '../App';
import { motion } from 'framer-motion';


const Loader = ({percent}) => {


  return (

<div className="relative w-full  h-screen overflow-hidden ">

    {/* <motion.div 
       initial={{x:"100%"}} 
        animate={{x:"50%"}}
         transition={{ease:"linear" , duration:5}} 
         
         className="bg-white h-[85%] mt-[3vw] absolute border-red-800 border-8 z-[0] w-[60%]" */}
       {/* /> */}

<div className="absolute inset-0 bg-black  z-[-1]" />
    <div className="w-full relative h-screen flex justify-center items-center bg-black  z-[10] ">
      <div className="w-[70%]  bg-[#f3f2f2] opacity-[1]   ">
     


      <div className=" px-20 py-2 text-[5vh] font-semibold font-['Neue Montreal']">
        ochi
      </div>

      <div className="textstructure mt-[8vh] px-12">
        {["WE CREATE", "EYE OPENING", "PRESENTATIONS"].map((item, index) => (
          <h1
            key={index}
            className='-mt-[1.3vw] text-[9vw] leading-[0.9] tracking-[-0.02em] font-semibold font-["Test_Founders_Grotesk_X_Condensed"]'
          >
            {item}
          </h1>
        ))}
      </div>

      <div className="loader mt-40 flex w-full items-center">
        <div className="loading-text mt-10 px-12 text-2xl">Loading:</div>
        <div className="text w-full text-right text-7xl mb-10 font-semibold pr-[2vw]">{percent}% </div>
      </div>
      </div>
    </div>
    </div>
  );
}

export default Loader;






   

