"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import CommonBtn from "../2d/commonBtn";

import { gsap } from "gsap";

export default function EkanamUspsDesk({ setFormOpen,uspSectionData }) {
    const swiperRef = useRef(null);


    const animateSlide = (activeIdx) => {
        const slides = document.querySelectorAll(".usp-slide");
        const active = slides[activeIdx];
        if (!active) return;

        const heading = active.querySelector(".usp-heading");
        const items = active.querySelectorAll(".usp-item");

        gsap.killTweensOf([heading, items]);

        gsap.fromTo(
            heading,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
        );

        gsap.fromTo(
            items,
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power3.out",
                stagger: 0.1,
                delay: 0.1,
            }
        );
    };

    useEffect(() => {
        const t = setTimeout(() => animateSlide(0), 50);
        return () => clearTimeout(t);
    }, []);

    return (
        <section className="relative usps_main_section h-screen overflow-hidden">
            <Swiper
                ref={swiperRef}
                slidesPerView={1}
                // direction="vertical"
                speed={1500}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                loop={true}
                navigation={{
                    nextEl: ".usp-next",
                    prevEl: ".usp-prev",
                }}
                modules={[Navigation, Autoplay]}
                className="h-full"
                onSwiper={(sw) => animateSlide(sw.activeIndex)}
                onSlideChange={(sw) => animateSlide(sw.activeIndex)}
            >
                {uspSectionData.map((section, sIdx) => (
                    <SwiperSlide key={sIdx}>
                        <div className={`usp-slide ${section.bg}  h-full w-full`}>
                            <div className="h-full w-full flex items-center justify-center">
                                <div className="lg:max-w-[1200px] w-full px-5">
                                    <h2 className="usp-heading midlandfontbold text-[#1a3827] tracking-[1px] text-center lg:text-[36px] text-[24px] mb-6">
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
                                                <p className="lg:text-[18px]">{item.desc}</p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Controls */}
            <button
                className="usp-prev absolute left-4 top-1/2 -translate-y-1/2 z-10"
                aria-label="Previous"
            >
                <img src="https://api.gvr.uat.websitedesigningcompany.co.in/frontend/images/ekanam/icon/left_arrow.webp" alt="left arroww" />
            </button>
            <button
                className="usp-next absolute right-4 top-1/2 -translate-y-1/2 z-10"
                aria-label="Next"
            >
                <img src="https://api.gvr.uat.websitedesigningcompany.co.in/frontend/images/ekanam/icon/right_arrow.webp" alt="right arroww" />
            </button>
            
                
      <CommonBtn customClass="absolute bottom-[30px] left-1/2 z-10 -translate-x-1/2" setFormOpen={setFormOpen}/>
        </section >
    );
}
