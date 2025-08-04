import React, { useEffect ,useState } from 'react';
import LocomotiveScroll from 'locomotive-scroll';
import Loader from './components/Loader';
import Home from './Home';
import { Routes, Route , useNavigate , useLocation } from 'react-router-dom'



function App() {

const locomotiveScroll = new LocomotiveScroll();


const [percent, setPercent] = useState(0);
const navigate = useNavigate();
const [loadingComplete, setLoadingComplete] = useState(false);
const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (percent === 100) {
      setTimeout(() => {
        setLoadingComplete(true);
        if (location.pathname === '/') {
          navigate('/home');
        }
      }, 50); 
    }
  }, [percent,navigate,location]);

  if (!loadingComplete && location.pathname === '/home' ) {
    return <Loader percent={percent} />;
  
  }


  return (
 <Routes>
 <Route path="/home" element={<Home />} />
  </Routes>   
 
  )
}

export default App






























































// import About from './pages/about'
// import Contact from './pages/contact'
// import Home from './pages/home'


// const App = () => {
//   return (
//     <div>
//       <Routes>
//         <Route path='/about' element={<About/>}  />
//         <Route path='/' element={<Home/>}  />
//         <Route path='/contact' element={<Contact/>}  />
       
//       </Routes>
//     </div>
//   )
// }

// export default App

// const App = () => {

// const[data,setData ] = useState([])



// const getData = async() =>{
//  const response =  await axios.get('https://picsum.photos/v2/list')
//  setData(response.data)
//  console.log(data)
// }

// useEffect(() => {
//   getData()
// },[])


//   return (
//     <div>
//       {<button onClick= {getData}  className='p-5 mt-5 bg-zinc-700 font-semibold active:scale-90 text-2xl text-white rounded'>Get Data</button> }
//    <div className='p-5 mt-5 bg-gray-500 text-white'>


//  {data.map(function(elem,idx) {
//     return <div key={idx} className='bg-gray-50 text-black flex items-center justify-between w-full px-7 g-8 py-6 rounded '>
// <img  className= 'h-40 ' src= {elem.download_url} alt="image {idx}"/>
//     <h1>{elem.author}</h1>
    
//     </div>
//    })}
//    </div>
//     </div>
//   )
// }
// export default App


