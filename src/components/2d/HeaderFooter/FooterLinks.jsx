"use client"
import React, { useContext } from "react";
import Link from "next/link";
import { ProjectsContext } from "@/context/ProjectsContext"; 

export default function FooterLinks({ toggelLinks }) {
  const BASE_ROOT = "https://greatvaluerealty.com/";

  const { projects: projectData } = useContext(ProjectsContext)
  return (
    <>
      <div className={`footerLinks text-left ${toggelLinks ? "active" : ""} bg-[#1a3827]`}>
        <div className="max-w-[95%] m-auto pt-12 pb-10 md:flex">

          {/* Residential Links */}
          <ul className="links_ul uppercase text-white w-[18%]">
            <li>
              <div className="heading-div  midlandfontmedium text-[18px] tracking-[4px] mb-5">Residential</div>
              {projectData &&
                projectData?.map((data) => (
                  <React.Fragment key={data.id}>
                    <Link
                      href={`${BASE_ROOT}${data.slug}`}
                      className="block tracking-[2px] mb-4 text-[14px]"
                    >
                      {data.name}
                    </Link>
                  </React.Fragment>
                ))}
            </li>
          </ul>

          {/* Commercial Links */}
          <ul className="links_ul uppercase text-white w-[18%]">
            <li>
              <div className="heading-div midlandfontmedium text-[18px] tracking-[4px] mb-5">Commercial</div>
              <Link className="block mb-4 tracking-[2px]  " href={`${BASE_ROOT}commercial-projects`}>Commercial</Link>
            </li>
          </ul>

          {/* Our Profile Links */}
          <ul className="links_ul uppercase text-white w-[18%]">
            <li>
              <div className="heading-div midlandfontmedium text-[18px] tracking-[4px] mb-5">Our Profile</div>
              <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}about-us`}>About Us</Link>
              <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}esg`}>ESG</Link>
              <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}gallery`}>Gallery</Link>
              <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}testimonials`}>testimonials</Link>
            </li>
          </ul>

          {/* Careers Links */}
          <ul className="links_ul uppercase text-white w-[18%]">
            <li>
              <div className="heading-div midlandfontmedium text-[18px] tracking-[4px] mb-5">Careers</div>
              <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}career`}>All Job Openings</Link>
            </li>
          </ul>

          {/* Buyer's Guide Links */}
          <ul className="links_ul uppercase text-white w-[27%]">
            <li>
              <div className="heading-div midlandfontmedium text-[18px] tracking-[4px] mb-5">Buyer's Guide</div>
              <div className="flex gap-3 justify-between">
                <div>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}blogs`}>Blogs</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}home-loan`}>Home Loans</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}tax-benefits`}>Tax Benefits</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}area-converter`}>Area Converter</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}property-investment`}>Property Investment</Link>
                </div>

                <div>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}nri-corner`}>NRI Corner</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}nri-investor`}>NRI Investors</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}emi-calculator`}>EMI Calculator</Link>
                  <Link className="block tracking-[2px] mb-4 text-[14px]" href={`${BASE_ROOT}faqs`}>FAQ</Link>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
