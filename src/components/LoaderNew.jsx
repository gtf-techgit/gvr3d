// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { prefix } from "../../config";

// const Loader = ({ everythingLoaded, onComplete }) => {
//   const imageRef = useRef(null);
//   const progressRef = useRef(null);
//   const containerRef = useRef(null);
//   const loopTween = useRef(null);
//   const progressTween = useRef(null);

//   useEffect(() => {
//     if (!everythingLoaded) {
//       // Start looping image animation
//       loopTween.current = gsap.to(imageRef.current, {
//         x: -50,
//         duration: 1,
//         ease: "power1.inOut",
//         yoyo: true,
//         repeat: -1,
//       });

//       // Slowly fill progress bar to 80% while loading
//       progressTween.current = gsap.to(progressRef.current, {
//         width: "80%",
//         duration: 1,
//         ease: "linear",
//       });
//     } else {
//       // Kill ongoing animations
//       if (loopTween.current) loopTween.current.kill();
//       if (progressTween.current) progressTween.current.kill();

//       // Animate progress bar to 100%, then expand/fade container
//       gsap.to(progressRef.current, {
//         width: "100%",
//         duration: 0.5,
//         ease: "power1.out",
//         onComplete: () => {
//           const tl = gsap.timeline({ onComplete });
//           tl.to([containerRef.current, imageRef.current], {
//             width: (i, target) =>
//               target === containerRef.current ? 600 : 1200,
//             height: 400,
//             duration: 0.6,
//             ease: "power2.out",
//           }, 0)
//           .to(containerRef.current, {
//             opacity: 0,
//             duration: 0.4,
//             ease: "power2.inOut",
//           }, 0);
//         },
//       });
//     }

//     return () => {
//       if (loopTween.current) loopTween.current.kill();
//       if (progressTween.current) progressTween.current.kill();
//     };
//   }, [everythingLoaded, onComplete]);

//   return (
//     <div className="fixed top-0 left-0 z-[102] w-full h-screen flex items-center justify-center bg-white">
//       <div>
//       <img
//           ref={imageRef}
//           src={`${prefix}textures/text.png`}
//           alt="loading"
//           className="w-[400px]"
//         />
//       <div
//         ref={containerRef}
//         className="relative w-[400px] h-[10px] bodrer border-gray-500 overflow-hidden pb-[50px]"
//       >
//         <div
//           ref={progressRef}
//           className="absolute bottom-0 left-0 h-1 bg-[#007837]"
//           style={{ width: "0%" }}
//         />
//       </div>
//       </div>
//     </div>
//   );
// };

// export default Loader;



// "use client";

// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { prefix } from "../../config";

// const Loader = ({ everythingLoaded, onComplete }) => {
//   const imageRef = useRef(null);
//   const progressRef = useRef(null);
//   const containerRef = useRef(null);
//   const loopTween = useRef(null);
//   const progressTween = useRef(null);

//   useEffect(() => {
//     if (!everythingLoaded) {
//       // Start looping image animation
//       loopTween.current = gsap.to(imageRef.current, {
//         x: -150,
//         duration: 1,
//         ease: "power1.inOut",
//         yoyo: true,
//         repeat: -1,
//       });

//       // Slowly fill progress bar to 80% while loading
//       progressTween.current = gsap.to(progressRef.current, {
//         width: "80%",
//         duration: 5,
//         ease: "linear",
//       });
//     } else {
//       // Kill ongoing animations
//       if (loopTween.current) loopTween.current.kill();
//       if (progressTween.current) progressTween.current.kill();

//       // Animate progress bar to 100%, then expand/fade container
//       gsap.to(progressRef.current, {
//         width: "100%",
//         duration: 0.5,
//         ease: "power1.out",
//         onComplete: () => {
//           const tl = gsap.timeline({ onComplete });
//           tl.to([containerRef.current, imageRef.current], {
//             width: (i, target) =>
//               target === containerRef.current ? 600 : 1200,
//             height: 400,
//             duration: 0.6,
//             ease: "power2.out",
//           }, 0)
//           .to(containerRef.current, {
//             opacity: 0,
//             duration: 0.4,
//             ease: "power2.inOut",
//           }, 0);
//         },
//       });
//     }

//     return () => {
//       if (loopTween.current) loopTween.current.kill();
//       if (progressTween.current) progressTween.current.kill();
//     };
//   }, [everythingLoaded, onComplete]);

//   return (
//     <div className="fixed top-0 left-0 z-[102] w-full h-screen flex items-center justify-center bg-white">
//       <div
//         ref={containerRef}
//         className="relative overflow-hidden border border-gray-300  pb-[50px]"
//         style={{ width: 150, height: 80 }}
//       >
//         <img
//           ref={imageRef}
//           src={`${prefix}images/loader.webp`}
//           alt="loading"
//           className="absolute top-0 left-0 max-w-none origin-left"
//           style={{
//             width: 300,
//             height: 80,
//             transform: "translateX(0px)",
//             userSelect: "none",
//             pointerEvents: "none",
//           }}
//           draggable={false}
//         />
//         <div
//           ref={progressRef}
//           className="absolute bottom-0 left-0 h-1 bg-[#007837]"
//           style={{ width: "0%" }}
//         />
//       </div>
//     </div>
//   );
// };

// export default Loader;
