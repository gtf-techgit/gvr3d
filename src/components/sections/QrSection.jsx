"use client";
import React from 'react'
import { prefix } from '../../../config';
import { IoMdCall } from "react-icons/io";

const QrSection = ({setFormOpen}) => {
  return (
    <div className='w-full lg:w-[94%] mx-auto'>
       <div className='qr-div lg:max-w-[400px] lg:mx-0 mx-auto lg:px-0 px-5 py-10 lg:relative'>
          <div className='flex gap-2'>
            <img
              src={`${prefix}images/ekanam/rera-qr.png`}
              alt="qr-img" />
            <div className='content-div'>
              <span className='lg:text-[10px] text-[9.8px] block leading-[14px] font-[600]'>RERA NUMBER: UPRERA PR3510056/09/2025</span>
              <span className='lg:text-[10px] text-[9.8px] block leading-[14px] font-[600]'>HTTPS://WWW.UP-RERA.IN</span>
              <span className='lg:text-[10px] text-[9.8px] block leading-[14px] font-[600]'>ACCOUNT NUMBER: 7865002900000018 | IFSC: PUNB0786500 BANK & BRANCH ADDRESS: PNB, SECTOR 104, NOIDA, UP LAUNCH DATE OF PROJECT: 11-06-2025</span>
            </div>
          </div>
        <div className="z-[13] fixed bottom-[60px] xl:bottom-[50px] z-[5] xl:right-[30px] right-[10px]">
          <div className="flex justify-end gap-x-4">
            <button
              onClick={() => setFormOpen(true)}
              className="bg-gradient-to-r uppercase  bg-[#375544] hover:bg-[#2b4b3a] text-white tracking-[2px] py-[8px] px-[30px] transition duration-300 ease-in-out transform hover:scale-105"

            >
              Enquire Now
            </button>
            <a href="tel:+917777079770"
              className="bg-[#375544] hover:bg-[#2b4b3a] py-[8px] px-[15px] text-white"
            >
              <IoMdCall className={`block lg:text-2xl text-2xl`} />
            </a>
          </div>
        </div>
        </div>
        </div>
  )
}

export default QrSection
