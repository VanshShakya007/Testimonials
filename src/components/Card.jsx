import React from "react";
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import {FiChevronLeft,FiChevronRight} from "react-icons/fi";


function Card({ review }) { 
    if (!review) return <div>Loading...</div>; 

    return (
        <div >
            <div className="absolute top-[-7rem] z-[10] mx-auto">
                <img  
                 className='aspect-square rounded-full w-[150px] h-[150px] z-25'
                src={review.image}/>
               <div className="w-[150px] h-[150px] bg-violet-500 rounded-full absolute
            top-[-6px] z-[-20] left-10px"></div>
            </div>
            <div className="text-center mt-5">
                <p className="font-bold text-3xl capitalize">{review.name}</p> 
            </div>
            <div>
                <p className="opacity-50 text-violet-600">{review.job}</p>
            </div>
            <div>
                <FaQuoteLeft className="mx-auto text-violet-700 opacity-50 mt-5"/>
            </div>
            <div className="text-sm text-gray-600 m-4">
                {review.text}
            </div>
            <div>
                <FaQuoteRight className="mx-auto text-violet-700 opacity-50 mb-5"/>
            </div>
            
        </div>
    );
}
export default Card;