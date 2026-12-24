"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import CommonBtn from "../2d/commonBtn";
gsap.registerPlugin(ScrollTrigger);

export default function EkanamUspsMob({setFormOpen, uspSectionData }) {
    // Refs for each section
    const lifestyleRef = useRef([]);
    const wellnessRef = useRef([]);
    const modernRef = useRef([]);
    const techRef = useRef([]);
    const hospitalityRef = useRef([]);

    const headingRefs = {
        lifestyle: useRef(null),
        wellness: useRef(null),
        modern: useRef(null),
        tech: useRef(null),
        hospitality: useRef(null),
    };

    const animateSection = (itemsRef, triggerSelector, headingRef) => {
        if (!itemsRef.current.length) return;

        gsap.from(headingRef.current, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: triggerSelector,
                start: "top 85%",
            },
        });

        gsap.from(itemsRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: triggerSelector,
                start: "top 60%",
                toggleActions: "play none none reverse",
            },
        });
    };

    useEffect(() => {
        animateSection(lifestyleRef, ".lifestyle", headingRefs.lifestyle);
        animateSection(wellnessRef, ".wellness", headingRefs.wellness);
        animateSection(modernRef, ".modern", headingRefs.modern);
        animateSection(techRef, ".tech", headingRefs.tech);
        animateSection(hospitalityRef, ".hospitality", headingRefs.hospitality);
    }, []);

    return (
        <section className="usps_main_section_mb ">
            {uspSectionData.map((section, sIdx) => (
                <div
                    key={sIdx}
                    className={`usp_boxes relative ${section.bgMb} w-full pt-12 pb-4`}>
                    <div className="w-full flex items-center justify-center">
                        <div className="lg:max-w-[1200px] w-full px-5">
                            <h2 className="usp-heading midlandfontbold text-[#1a3827] tracking-[1px] text-center lg:text-[18px] text-[24px] mb-6">
                                {section.heading}
                            </h2>

                            <ul className="flex_points flex justify-center flex-wrap text-center">
                                {section.items.map((item, i) => (
                                    <li key={i} className="usp-item lg:w-[43%] p-8">
                                        <img
                                            className="flex justify-center m-auto"
                                            src={item.img}
                                            alt={item.title}
                                        />
                                        <h3 className="midlandfontbold lg:text-[28px] text-[18px] tracking-[3px] capitalize py-6">
                                            {item.title}
                                        </h3>
                                        <p className="lg:text-[16px]">{item.desc}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            ))}

            
                
      <CommonBtn customClass="my-[30px]" setFormOpen={setFormOpen}/>
        </section>
    );
}
