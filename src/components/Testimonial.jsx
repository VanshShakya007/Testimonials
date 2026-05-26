import React, { useState } from 'react';
import Card from './Card';
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

function Testimonial({ Reviews }) {
    const [index, setIndex] = useState(0);

    function leftShiftHandler() {
        if (index - 1 < 0) {
            setIndex(Reviews.length - 1);
        } else {
            setIndex(index - 1);
        }
    }

    function rightShiftHandler() {
        if (index + 1 >= Reviews.length) {
            setIndex(0);
        } else {
            setIndex(index + 1);
        }
    }

    function surpriseHandler() {
        let randomIndex = Math.floor(Math.random() * Reviews.length);
        setIndex(randomIndex);
    }

    return (
        <div className="bg-white flex flex-col md:relative w-1/2 mx-auto mt-10 rounded-md shadow-xl">
            <Card review={Reviews[index]} /> 
            
            <div className="text-xl text-violet-700 opacity-50 ">
                <button 
                    onClick={leftShiftHandler}
                    className="p-2 cursor-pointer hover:opacity-70">
                    <FiChevronLeft/>
                </button>
                <button onClick={rightShiftHandler}>
                    <FiChevronRight className="cursor-pointer hover:opacity-70"/>
                </button>
            </div>
            
            <div>
                <button 
                    onClick={surpriseHandler}
                    className=" transition-all duration-200 mx-auto mb-5 text-sm bg-violet-900 opacity-60 text-white cursor-pointer rounded-sm px-7 py-2 font-bold hover:opacity-70">
                    Surprise Me
                </button>
            </div> 
        </div>
    );
}

export default Testimonial;