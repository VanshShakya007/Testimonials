import { useState, useEffect } from 'react'
import './App.css'
import React from 'react'
import Testimonial from './components/Testimonial'
import Card from './components/Card'
import Reviews from "./Data";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='flex flex-col w-[100vw] h-[100vh] justify-center align-center bg-gray-300'>
      <div  className='text-center'>
     
        <h1 className='text-4xl font-bold '>Our Testimonials</h1>
     
        <div className='bg-violet-400 h-[4px] w-1/5 mt-1 mx-auto'></div>
     
        <Testimonial Reviews={Reviews} />        
      </div>
    </div>
  )
}
export default App



