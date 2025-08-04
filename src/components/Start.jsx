
import React, { useEffect, useState } from 'react' ;

const Start = () => {

const[rotate,setRotate] = useState(0);

useEffect(() => {
  window.addEventListener("mousemove",(e)=>{
    let mouseX = e.clientX;
    let mouseY = e.clientY;

    let deltaX = mouseX- window.innerWidth/2;
    let deltaY = mouseY- window.innerHeight/2;

var angle= Math.atan2(deltaY,deltaX) * (180/Math.PI);
setRotate(angle-180);
  });
} )





  return (
   <div className="w-full realtive mt-20 pt-[10vh]  h-screen bg-[#CDEA68] text-center ">

    <h1 className='uppercase text-black text-[30vh] bold font-["Test_Founders_Grotesk_X_Condensed"] leading-none '>ready </h1>

     <div className='  w-max z-10 relative  left-1/2   -translate-x-1/2  flex  '>
        <div className="w-[12vw] h-[12vw] flex justify-center items-center bg-white rounded-full">
          <div  className="w-[7vw] h-[7vw] bg-black rounded-full  relative">
            <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)` }}
             className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]  w-full h-10  ">
            <div className="w-[1.5vw] h-[1.5vw] bg-white rounded-full"></div>
          </div> </div>
        </div>
        <div className="w-[12vw] h-[12vw] flex justify-center items-center bg-white rounded-full">
          <div className="w-[7vw] h-[7vw] bg-black rounded-full  relative">
            <div style={{transform:`translate(-50%,-50%) rotate(${rotate}deg)` }}
             className="line absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]  w-full h-10  ">
            <div className="w-[1.5vw] h-[1.5vw] bg-white rounded-full"></div>
          </div> </div>
        </div>
      </div>
   
    
     <h1 className='uppercase -mt-[38vh] text-black text-[30vh] bold font-["Test_Founders_Grotesk_X_Condensed"] '> to start</h1>
      <h1 className='uppercase -mt-[21vh] text-black text-[30vh] bold font-["Test_Founders_Grotesk_X_Condensed"] '> the project ?</h1>
  
  
 

   </div>
  )
}

export default Start
