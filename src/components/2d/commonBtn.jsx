import React from 'react'
import { BsArrowUpRight } from "react-icons/bs";

const commonBtn = ({customClass,setFormOpen}) => {
  return (
  <button
   onClick={() => setFormOpen(true)}
  className={`
    uppercase cursor-pointer focus-visible:outline-none focus-visible:ring-0
    text-[14px] tracking-[1px] 
    flex items-center gap-[12px] justify-center m-auto ${customClass} `}>
  Know More <BsArrowUpRight />
</button>
  )
}

export default commonBtn
