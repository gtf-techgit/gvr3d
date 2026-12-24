"use client";
import React from "react";
import { prefix } from "../../../config";

const ArrowButton = ({ onClick,active }) => {
  return (
<div
  className={`group z-2 cursor-pointer absolute right-[20px] md:right-[50px] top-1/2 -translate-y-1/2 ${active ? "z-[13]": ""}`}
>
  <div
      onClick={onClick} className="flex w-16 sm:w-20 justify-end relative">
    {/* Big Arrow */}
    <img
      src={`${prefix}images/arrows.webp`}
      alt="arrow"
      className="w-16 sm:w-20 absolute z-11 top-1/2 -translate-y-1/2 -translate-x-[15%] transition-transform duration-300 ease-in-out group-hover:translate-x-[25px]"
    />

    {/* Circle */}
    <div
      className={`w-8 sm:w-10 h-8 sm:h-10 rounded-full border border-white relative z-10 ${active ? "bg-[#007837]" : ""}`}
    ></div>
  </div>
</div>


  );
};

export default ArrowButton;
