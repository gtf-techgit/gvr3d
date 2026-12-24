"use clinet";
import React, { useState } from 'react'

const EnquiryButton = ({ setFormOpen, slideIndex }) => {
    return (
        <>
            <div className={`cta_btn flex justify-center items-center h-full`}>
                <button
                    onClick={() => setFormOpen(true)}
                    className={`bg-gradient-to-r cursor-pointer border ${slideIndex === 0 ? "border-black text-black hover:bg-[#ffffff52]" : "border-white text-white hover:bg-[#00000052]"
                        }  uppercase bg-transparent text-sm sm:text-lg mb-20 md:mb-48 tracking-[2px] py-[8px] px-[30px] transition duration-300 ease-in-out transform hover:scale-105 ${slideIndex == 2 ? "z-[13] !mb-[0] absolute bottom-[30.5%] md:bottom-[15%] left-1/2 -translate-x-1/2 !bg-[#80808042] hover:!bg-[#007837]" : ""}`}
                >
                    Enquire Now
                </button>
            </div>

        </>
    )
}

export default EnquiryButton
