"use client"
import React, { useEffect, useLayoutEffect, useRef } from "react";
// import CommonBtn from "../../components/commonBtn";
import { BsArrowUpRight } from "react-icons/bs";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// ⚡ Requires GSAP Business/Trial for SplitText
import { SplitText } from "gsap/SplitText";
import { prefix } from "../../../config";
import CommonBtn from "../2d/commonBtn";

gsap.registerPlugin(ScrollTrigger, SplitText);

const EkanamContent = ({setFormOpen}) => {
  return (
    <div className="bg_leef ">
    <div
      id="textSection"
      className=" lg:text-center md:text-center sm:text-left w-full sm:w-[80%] md:w-[70%] lg:w-[60%] m-auto lg:py-[80px] md:py-[60px] pb-[58px] px-5"
    >
      <h1 className="text-center midlandfontbold lg:leading-[55px] leading-[45px] lg:text-[32px] text-[23px] tracking-[1px] text-[#1a3827] lg:max-w-[95%] m-auto lg:pb-12 py-5 midlandfontbold usp-heading lg:text-2xl gap-2"
      >
        The Last Land Parcel of Sector 107: Envisioned as a Timeless Icon.
      </h1>

      <p className="lg:leading-6 md:leading-6 leading-8 text-center lg:pb-12 pb-5">
        In the heart of Sector 107 lies its final luxury landmark — the last
        land parcel reserved for something truly extraordinary. More than just
        an address, it is a rare opportunity to own a piece of timeless
        distinction. Crafted with vision, designed for legacy, and built for
        those who expect nothing less than greatness. This is not just where
        you live — this is what great looks like. 
      </p>

      <CommonBtn setFormOpen={setFormOpen}/>
    </div>
    </div>
  );
};

export default EkanamContent;
