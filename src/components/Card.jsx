import React from 'react'
import logo from '../assets/logo.svg';
import logo3 from '../assets/logo3.png';

const Card = () => {
  return (
  <div className="w-full h-max">
   <div className="cardcontainer flex h-max w-full ">

   <div className="card w-[98%] h-96  bg-[#004D43] rounded-lg ml-[5vw]
  flex  flex-col justify-between border-2 border-black">
   
    <h1 className='text-6xl mt-[16vh] text-center text-[#CdEA68] h-[5vw]' >ochi</h1>
    <button className='border-2 w-[8vw] h-[2vw] rounded-full border-[#CdEA68] text-[#CdEA68] my-3 mx-3 ' >@2019-2022</button>
   </div>
   
   

   <div className="card  h-96  bg-[#211d1b]   rounded-lg mx-6
   w-[40%] flex  flex-col justify-between  items-center   ">
     
    <img className=' mt-[16vh]' src={logo} alt="" />
    <button className='border-2 w-[13vw] -ml-[3vw]  h-[2vw] rounded-full border-white text-white my-3 mx-3 ' >RATING 5.0 ON CLUTCH</button>
   </div>


   
   <div className="card  h-96  bg-[#211d1b] rounded-lg 
     flex  flex-col justify-between  w-[40%]  mr-[5vw]  items-center  "><img className='w-[7vw]  mt-[12vh]' src={logo3} alt="" />
   <button className='border-2 w-[15vw] -ml-[1vw] h-[2vw] rounded-full border-white text-white tracking-tighter my-3 mx-3 ' >BUSSINESS BOOTCAMP ALUMNI</button></div>
   </div>
   


</div>
   
  )
}

export default Card


//  mt-[20vw] mr-[20vw]