"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState, useRef } from "react";
import Navbar from "./Navbar";
import { Leva } from "leva";
import Scene2 from "./Scene2";
import Loader from "./Loader";
import ArrowButton from "./2d/ArrowButton";
import EnquiryButton from "./2d/EnquiryButton";
// import CallButton from "./2d/CallButton";
import Text from "./2d/Text";
import dynamic from "next/dynamic";

// Lazy-loaded sections for better performance
const EkanamContent = dynamic(() => import("./sections/EkanamContent"), { ssr: false });
const LocationSection = dynamic(() => import("./LocationSection"), { ssr: false });
const EkanamUsps = dynamic(() => import("./sections/EkanamUsps"), { ssr: false });
const ContactForm = dynamic(() => import("./ContactForm"), { ssr: false });
const QrSection = dynamic(() => import("./sections/QrSection"), { ssr: false });
const Footer = dynamic(() => import("./2d/HeaderFooter/Footer"), { ssr: false });
const QueryForm = dynamic(() => import("./QueryForm2"), { ssr: false });

export default function Experience({ projectName }) {
  const [texturesLoaded, setTexturesLoaded] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(true); // Video preview is static thumbnail
  const [animationEnd, setAnimationEnd] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0); // central state
  const [speed, setSpeed] = useState(0.02);
  const [formOpen, setFormOpen] = useState(false);

  const everythingLoaded = texturesLoaded && videoLoaded;

  // Arrow handler in parent
  const handleArrowClick = () => {
    const nextIndex = (slideIndex + 1) % 2;
    setSpeed(0.5);
    setTimeout(() => {
      setSlideIndex(nextIndex);
      setSpeed(0.02);
    }, 800);
  };

  return (
    <main className="w-full relative">
      <div className="w-full h-screen relative">
        {/* Loader for 3D scene */}
        {!animationEnd && (
          <Loader everythingLoaded={everythingLoaded} onComplete={() => setAnimationEnd(true)} />
        )}

        <Canvas
          shadows
          camera={{ position: [0, 0, 5], fov: 75 }}
          id="scene-container"
          className={`transition-opacity duration-1000 ${
            animationEnd ? "opacity-100" : "opacity-0 h-[0px] pointer-events-none"
          }`}
        >
          <ambientLight intensity={1.4} />
          <Suspense fallback={null}>
            <Scene2
              setTexturesLoaded={setTexturesLoaded}
              slideIndex={slideIndex}
              speed={speed}
              setSpeed={setSpeed}
            />
          </Suspense>
          <Leva hidden />
        </Canvas>

        <div className={`absolute inset-0 ${slideIndex !== 2 && "z-[11]"}`}>
          {slideIndex !== 2 && <Navbar slideIndex={slideIndex} />}
          <EnquiryButton setFormOpen={setFormOpen} slideIndex={slideIndex} />
          {slideIndex !== 2 && <Text slideIndex={slideIndex} />}
          <ArrowButton active={slideIndex === 2} onClick={handleArrowClick} />
          {/* <CallButton active={slideIndex === 2} /> */}
        </div>
      </div>

      {/* Lazy-loaded sections */}
      <Suspense fallback={null}>
        <EkanamContent setFormOpen={setFormOpen} />
      </Suspense>

      <Suspense fallback={null}>
        <LocationSection active={true} setVideoLoaded={setVideoLoaded} />
      </Suspense>

      <Suspense fallback={null}>
        <EkanamUsps setFormOpen={setFormOpen} />
      </Suspense>

      <Suspense fallback={null}>
        <ContactForm projectName={projectName} />
      </Suspense>

      <Suspense fallback={null}>
        <QrSection setFormOpen={setFormOpen}/>
      </Suspense>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {formOpen && (
        <Suspense fallback={null}>
          <QueryForm projectName={projectName} onClose={() => setFormOpen(false)} />
        </Suspense>
      )}
    </main>
  );
}
