import React from 'react'
import { IoCall } from "react-icons/io5";

const CallButton = ({active}) => {
    return (

        <div className="absolute z-[101] right-[10px] md:right-10 bottom-7 sm:bottom-5 text-white flex justify-center md:justify-between items-center gap-5 md:gap-0">
            <a href="tel:+917777079770">
                <div className={`call text-white cursor-pointer ${active ? "bg-[#007837] hover:bg-[#007837]" : "bg-transparent hover:bg-gray-400"}  border-white border w-10 h-10 rounded-full flex justify-center items-center p-1`}>
                    <IoCall size={20} />
                </div>
            </a>
        </div>
    )
}

export default CallButton
