// "use client";
// import React, { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import Player from "@vimeo/player";
// import { useIsMobile } from "./hooks/useIsMobile";

// gsap.registerPlugin(ScrollTrigger);

// export default function LocationSection({ setVideoLoaded, active }) {
//   const isMobile = useIsMobile();
//   const iframeRef = useRef(null);

//   // Vimeo player setup to detect when video is ready
//   useEffect(() => {
//     if (!iframeRef.current) return;
//     const player = new Player(iframeRef.current);
//     player.on("loaded", () => {
//       setVideoLoaded(true);
//     });
//     return () => {
//       player.off("loaded");
//       player.destroy();
//     };
//   }, [setVideoLoaded]);

//   // Play/pause based on active
//   useEffect(() => {
//     if (!iframeRef.current) return;
//     const player = new Player(iframeRef.current);

//     if (active) {
//       player
//         .play()
//         .then(() => {
//           // Unmute only on desktop
//           if (!isMobile) {
//             player.setVolume(1).catch((err) => {
//               console.log("Autoplay with sound blocked:", err);
//             });
//           }
//         })
//         .catch((err) => {
//           console.log("Autoplay blocked:", err);
//         });
//     } else {
//       player.pause();
//     }
//   }, [active, isMobile]);

//   return (
//     <div
//       className={`map bg-[#C9C9C9] fixed top-0 left-0 h-screen w-full ${
//         active ? "opacity-100 z-[12]" : "opacity-0 z-[0]"
//       }`}
//     >
//       <div className="video_wrapper relative lg:min-h-[700px] min-h-[auto] w-full">
//         <div className="relative w-full h-full">
//           {isMobile ? (
//             <iframe
//               ref={iframeRef}
//               src="https://player.vimeo.com/video/1117431159?badge=0&autoplay=1&loop=1&muted=1&controls=1&title=0&byline=0&portrait=0"
//               className="block w-full min-h-[100vh] object-cover"
//               frameBorder="0"
//               allow="autoplay; fullscreen; picture-in-picture"
//               allowFullScreen
//               playsInline
//               title="Vimeo video"
//             ></iframe>
//           ) : (
//             <iframe
//               ref={iframeRef}
//               src="https://player.vimeo.com/video/1117374172?badge=0&autoplay=1&loop=1&muted=0&controls=1&title=0&byline=0&portrait=0"
//               className="block w-full h-full lg:min-h-[100vh] min-h-[300px] object-cover"
//               frameBorder="0"
//               allow="autoplay; fullscreen; picture-in-picture"
//               allowFullScreen
//               title="Vimeo video"
//             ></iframe>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import React, { useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import { TiSocialYoutube } from "react-icons/ti";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefix } from "../../config";

gsap.registerPlugin(ScrollTrigger);

export default function LocationSection({setVideoLoaded}) {
  const headerRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const el = headerRef.current;

    gsap.fromTo(
      el,
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  

  return (
    <div className="map  relative">
      <div className="lg:max-w-[1200px] px-[10px] m-auto lg:pb-8">
        <div ref={headerRef} className="header_div">
          <h2 className="midlandfontbold  text-[#1a3827] usp-heading tracking-[1px] flex items-center justify-center gap-2 lg:text-[40px] text-[26px] lg:mb-8 mb-5">
            {"A Landmark Location"}
          </h2>
          <p className="lg:leading-6 md:leading-6 leading-8 text-center lg:text-[20px]">
            The last parcel of Sector 107, reserved for greatness.
          </p>
        </div>
      </div>

      <div className="video_wrapper relative lg:min-h-[700px] min-h-[auto] w-full">
        {!showVideo ? (
          <div className="relative w-full h-full">
            {/* Vimeo preview with its own thumbnail + play button */}
            {/* <img src={`${prefix}videos/video-thumbnail.webp`} alt="Video Preview" className="w-full lg:h-[100vh] h-[300px]"/> */}
            <picture>
  {/* mobile first */}
  <source
    media="(max-width: 767px)"
    srcSet={`${prefix}videos/video-thumbnail-mobile.webp`}
    type="image/webp"
  />

  {/* desktop / default */}
  <source
    media="(min-width: 768px)"
    srcSet={`${prefix}videos/video-thumbnail.webp`}
    type="image/webp"
  />

  <img
    src={`${prefix}videos/video-thumbnail.webp`}         // fallback/default
    alt="Video Preview"
    className="w-full lg:h-[100vh] h-[300px]"
    loading="eager"                                      // prioritize for LCP (if this is critical)
    decoding="async"
  />
</picture>

            {/* <iframe
              // ref={iframeRef}
              src="https://player.vimeo.com/video/1117374172?badge=0&autopause=0&title=0&byline=0&portrait=0"
              className="w-full lg:h-[100vh] h-[300px]"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Vimeo preview"
              onLoad={() => setVideoLoaded(true)}
            ></iframe> */}

            {/* Custom overlay play button (optional) */}
            <button
              onClick={() => setShowVideo(true)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label="Play video"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute lg:p-5 p-3 bg-white z-[1]"></span>
                <TiSocialYoutube className="relative z-[2] text-red-600 hover:text-red-700 transition duration-300 w-[80px] h-[80px] lg:w-[120px] lg:h-[120px]" />
              </div>
            </button>
          </div>
        ) : (
          <div className="relative w-full h-full">
            {/* Vimeo autoplay when user clicks */}
            <iframe
              src="https://player.vimeo.com/video/1117374172?autoplay=1&muted=1&title=0&byline=0&portrait=0"
              className="block w-full h-full lg:min-h-[100vh] min-h-[300px] object-cover"
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Vimeo video"
            ></iframe>

            {/* Close button */}
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2"
              aria-label="Close video"
            >
              <IoClose className="text-[24px]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

