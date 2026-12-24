"use client";
import React, { useEffect, useState } from 'react'
import { useIsMobile } from '../hooks/useIsMobile';
import { FaLocationDot } from "react-icons/fa6";

const Text = ({ slideIndex }) => {
    const isMobile = useIsMobile();
  const [showOverlay, setShowOverlay] = useState(false);
  // Delay overlay for slideIndex 1
  useEffect(() => {
    let timeout;
    if (slideIndex === 1 && isMobile) {
      setShowOverlay(false); // reset
      timeout = setTimeout(() => setShowOverlay(true), 400); // delay in ms
    } else {
      setShowOverlay(false);
    }
    return () => clearTimeout(timeout);
  }, [slideIndex, isMobile]);
    return (
        <>
            <div className="text-[16px] md:text-[20px] z-10 px-[15px] md:px-[0] bottom_text uppercase tracking-wider w-full sm:text-xl absolute bottom-8 sm:bottom-10 flex flex-col justify-center items-center text-center text-white">
                {slideIndex == 1 ? "Dinner Dates on the 40th* floor" :  "Cloudside swims on the 40th* floor" }
                <span className="mt-[7px] text-[12px] md:text-[14px] ">
                    
                    Coming Soon{" "}
                    <div className="flex items-top mt-[5px]">
                        <FaLocationDot className="mx-[3px] mt-[1px] text-[#007837]" /> Sector 107 Noida
                    </div>
                </span>
                {showOverlay && <div className="absolute bg-black w-full z-[-1] h-40 left-0 -bottom-10"></div>}
            </div>
        </>
    )
}

export default Text
