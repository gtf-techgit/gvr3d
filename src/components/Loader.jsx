


"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefix } from "../../config";
import { useIsMobile } from "./hooks/useIsMobile";

const Loader = ({ everythingLoaded, onComplete }) => {
  const imageRef = useRef(null);
  const progressRef = useRef(null);
  const containerRef = useRef(null);
  const loopTween = useRef(null);
  const progressTween = useRef(null);
      const isMobile = useIsMobile();

useEffect(() => {
  if (!everythingLoaded) {
    // Slowly fill progress bar to 80% while loading
    progressTween.current = gsap.to(progressRef.current, {
      width: "80%",
      duration: 3,
      ease: "linear",
    });
  } else {
    // Kill ongoing animations
    if (loopTween.current) loopTween.current.kill();
    if (progressTween.current) progressTween.current.kill();

    // Animate progress bar to 100%
    gsap.to(progressRef.current, {
      width: "100%",
      duration: 0.5,
      ease: "power1.out",
      onComplete: () => {
        const tl = gsap.timeline({ onComplete });

        // Zoom the image
        tl.to(imageRef.current, {
          width: isMobile ? 300 : 600,
          duration: 0.6,
          ease: "power2.out",
        });

        // Fade out progress bar container
        tl.to(containerRef.current, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut",
        }, "<"); // "<" starts at the same time as previous tween
      },
    });
  }

  return () => {
    if (loopTween.current) loopTween.current.kill();
    if (progressTween.current) progressTween.current.kill();
  };
}, [everythingLoaded, onComplete]);


  return (
    <div className="fixed top-0 left-0 z-[102] w-full h-screen flex items-center justify-center bg-white">
      <div>
      <img
          ref={imageRef}
          src={`${prefix}textures/text.png`}
          alt="loading"
          className={`w-[200px] md:w-[400px]`}
        />
      <div
        ref={containerRef}
        className="relative w-[200px] md:w-[400px] h-[5px] border border-gray-500 overflow-hidden"
      >
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-[5px] bg-[#007837]"
          style={{ width: "0%" }}
        />
      </div>
      </div>
    </div>
  );
};

export default Loader;

